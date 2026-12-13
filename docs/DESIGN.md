# 505 Canada website — design

Static site (GitHub Pages, no build step) + Supabase (Postgres, Auth, Storage, one Edge Function) + Stripe Payment Links.

## Repo layout
```
index.html                 SPA shell (hash routing)
css/site.css               styles (look = mockup B2: navy/teal, Manrope, photo hero)
js/config.js               SUPABASE_URL, SUPABASE_ANON_KEY (public by design), SEASON
js/api.js                  ONLY module that talks to Supabase; exports async functions used by pages
js/app.js                  router + shell (nav, auth state, toasts)
js/pages/*.js              one module per route
js/lib/*.js                helpers (markdown render, image resize, escape)
assets/                    logo, hero photo
content/legacy/            images downloaded from the old 505.ca posts
content/resources/*.md     static resource pages (tuning, improve, tools, suppliers, rules)
supabase/migrations/       SQL (schema, RLS, storage, triggers)
supabase/seed.sql          fleets, tiers, scraped posts
supabase/functions/stripe-webhook/index.ts
tests/                     preview.html (import-map swaps js/api.js for tests/mock-api.js), SQL tests
scripts/scrape/            505.ca scraper (node)
```

CDN libs (ESM via jsdelivr, pinned): @supabase/supabase-js@2.45.4, marked@12.0.2, dompurify@3.1.6.

## Roles
- **Public (no account):** read schedule, news, classifieds (active), fleets, boat registry, boat photos, certificates; search by sail number.
- **Signed in (any account, no dues):** claim boats, upload certificates and photos for boats they own, create/edit own classifieds.
- **Member (paid for current season):** everything above + write news posts + see fleet member lists.
- **Admin (`profiles.is_admin`):** edit the schedule (in the Google Sheet), edit/delete any content, record manual (cash/e-transfer) payments, view all members.

Helper SQL functions (security definer, stable): `is_admin()`, `is_member(uid default auth.uid())`, `owns_boat(boat_id bigint)`.

## Tables (schema `public`)
| table | columns | read | write |
|---|---|---|---|
| fleets | id bigint identity, slug text unique, name, region, description, captain_name, contact_email | all | admin |
| profiles | id uuid PK → auth.users on delete cascade, full_name, home_fleet_id → fleets, is_admin bool default false, created_at | all (name + fleet only are shown) | self (not is_admin — enforced by trigger), admin |
| profile_private | id uuid PK → profiles, birth_date date, phone | self, admin | self, admin |
| membership_tiers | code text PK, name, description, price_cents int, sort int, stripe_payment_link text | all | admin |
| memberships | id bigint identity, user_id → profiles, tier → membership_tiers, season int, paid_until date, amount_cents, source text ('stripe','manual'), stripe_session_id text unique, created_at | self, admin | admin, service role (webhook) |
| boats | id bigint identity, sail_number text unique not null (trimmed, digits/letters only, upper), name, builder, year_built int, hull_colour, notes, created_by → profiles, created_at | all | insert: signed in; update: owner or admin; delete: admin |
| boat_owners | boat_id → boats cascade, user_id → profiles cascade, created_at, PK(boat_id,user_id) | all | insert: self (user_id = auth.uid()); delete: self or admin. Multiple co-owners allowed. |
| certificates | id bigint identity, boat_id → boats cascade, file_path text (storage key in bucket `certificates`), issued_on date, measurer text, uploaded_by, created_at | all | insert: boat owner; delete: uploader or admin. Latest by issued_on/created_at = current. |
| boat_photos | id bigint identity, boat_id → boats cascade, classified_id → classifieds null on delete set null, file_path (bucket `boat-photos`), caption, uploaded_by, created_at | all | insert: boat owner; delete: uploader or admin |
| classifieds | id bigint identity, boat_id → boats (required), seller_id → profiles, title, price_cents int, location, description, contact_email, contact_phone, status text check in ('active','sold','withdrawn') default 'active', created_at, updated_at | all where status='active' OR seller OR admin | insert: boat owner (seller_id = auth.uid()); update/delete: seller or admin |
| posts | id bigint identity, slug text unique, title, excerpt, body_md, cover_path text null (bucket `post-images` key, or site-relative path for legacy), author_id → profiles null, author_name text, published_at timestamptz, source_url text null, created_at | all | insert: member or admin (author_id = auth.uid()); update/delete: author or admin |

The regatta schedule is not in the database. The site fetches the published Google Sheet CSV (`SCHEDULE_CSV_URL` in `js/config.js`) on each visit and parses it in `js/lib/schedule.js`. CSV export drops cell colours, so region is inferred from area and title text, and tentative from words like "tentative", "not confirmed" or "TBC" in the Comment column. Admins edit the sheet itself (`SCHEDULE_EDIT_URL`).

View `fleet_members(fleet_id)` → set-returning security-definer function returning (full_name, boats text[], is_member bool) only if `is_member() or is_admin()`, else empty.

Triggers:
- on `auth.users` insert → create `profiles` (full_name from `raw_user_meta_data->>'full_name'` or `'name'`) and `profile_private` (birth_date from `raw_user_meta_data->>'birth_date'` if a valid date).
- on `boats` insert → add creator to `boat_owners`.
- normalise `boats.sail_number` (upper, strip spaces/hyphens) before insert/update.
- `profiles` update by non-admin cannot change `is_admin`.

## Storage buckets (all public read)
- `boat-photos`: key `{boat_id}/{uuid}.jpg`; insert allowed if `owns_boat(first folder)`; delete by owner of object or admin.
- `certificates`: key `{boat_id}/{uuid}.{pdf|jpg|png}`; same rule. Max 10 MB, mime pdf/jpeg/png/webp.
- `post-images`: key `{user_id}/{uuid}.jpg`; insert if `is_member() or is_admin()` and first folder = auth.uid().
Photos are resized in the browser before upload (long edge 1600px, JPEG q0.82, plus nothing else).

## Payments
Each `membership_tiers` row holds a Stripe Payment Link URL. The site opens `link + '?client_reference_id=' + user.id + '&prefilled_email=' + email`. Stripe calls `supabase/functions/stripe-webhook` on `checkout.session.completed`; it verifies the signature (`STRIPE_WEBHOOK_SECRET`), finds the tier whose `stripe_payment_link` id matches `session.payment_link` (store the link URL; the function looks up the Payment Link id → URL via the Stripe API using `STRIPE_SECRET_KEY`, or matches on a `tier` metadata key set on the Payment Link — prefer metadata `tier`), and inserts a `memberships` row (season = current year, paid_until = Dec 31 of season, source 'stripe'). Idempotent on stripe_session_id.

## Routes (hash)
`#home`, `#schedule`, `#news`, `#post/{slug}`, `#write` (members), `#classifieds`, `#listing/{id}`, `#sell` (signed in), `#registry` (sail-number search), `#boat/{sail}`, `#fleets`, `#fleet/{slug}`, `#resources`, `#resources/{topic}`, `#membership`, `#account`, `#login`, `#signup`, `#admin`.
