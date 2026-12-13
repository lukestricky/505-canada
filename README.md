# 505 Canada

Website for the Canadian International 505 Association: regatta schedule, news, public boat registry with measurement certificates and photos, classifieds, fleets, resources and online membership dues.

- **Site:** static HTML/CSS/JS (no build step), hosted on GitHub Pages.
- **Back end:** Supabase (Postgres + Auth + Storage + one Edge Function).
- **Payments:** Stripe Payment Links, confirmed by a webhook.

Design and data model: [docs/DESIGN.md](docs/DESIGN.md).

## Schedule

The schedule is read live from a published Google Sheet (`SCHEDULE_CSV_URL` in `js/config.js`), not the database. Edits show up on the site within about 5 minutes. Region and tentative status are inferred from text because CSV drops cell colours, so put "tentative" in the Comment column. Set `SCHEDULE_EDIT_URL` to show admins an "Edit in Google Sheets" button.

## Who can do what
| | Public | Signed in (free) | Paid member | Admin |
|---|---|---|---|---|
| Read schedule, news, registry, certificates, classifieds | ✓ | ✓ | ✓ | ✓ |
| Claim boats, upload certificates and photos, post classifieds | | ✓ | ✓ | ✓ |
| Write news posts, see fleet member lists | | | ✓ | ✓ |
| Record manual payments, moderate | | | | ✓ |

## Setup

### 1. Supabase
1. Create a project at supabase.com (free plan).
2. Apply the schema and seed data (fleets, membership tiers, and the posts migrated from the old 505.ca):
   ```sh
   supabase login
   supabase link --project-ref <project-ref>
   supabase db push --include-seed
   ```
   Or paste `supabase/migrations/*.sql` and then `supabase/seed.sql` into the dashboard SQL editor.
3. Copy **Project URL** and **anon public key** (Project Settings → API) into `js/config.js`.
4. **Authentication → URL Configuration:** set Site URL to the live site (e.g. `https://505.ca`) and add it, plus `https://lukestricky.github.io/505-canada/`, to Redirect URLs.
5. **Authentication → Providers → Google:** enable it with a Google Cloud OAuth client. Its authorised redirect URI is `https://<project-ref>.supabase.co/auth/v1/callback`.
6. **Authentication → SMTP:** add a custom SMTP sender (e.g. Resend's free tier), because the built-in mailer is heavily rate-limited.
7. Sign up on the site, then make yourself admin in the SQL editor:
   ```sql
   update profiles set is_admin = true where id = (select id from auth.users where email = 'you@example.com');
   ```

### 2. Stripe (membership dues)
1. Create one Payment Link per tier, and give each link metadata `tier` = `full`, `crew`, `youth` or `family`.
2. Store each link's URL in its tier row:
   ```sql
   update membership_tiers set stripe_payment_link = 'https://buy.stripe.com/...' where code = 'full';
   ```
3. Deploy the webhook and set its secrets:
   ```sh
   supabase secrets set STRIPE_SECRET_KEY=sk_live_... STRIPE_WEBHOOK_SECRET=whsec_...
   supabase functions deploy stripe-webhook --no-verify-jwt
   ```
4. In Stripe, add a webhook endpoint at `https://<project-ref>.supabase.co/functions/v1/stripe-webhook` for the `checkout.session.completed` event.

Cash and e-transfer payments are recorded by an admin on the site's `#admin` page.

### 3. GitHub Pages
Settings → Pages → Deploy from branch → `main`, folder `/`. For the custom domain, add `505.ca` there and point DNS at GitHub Pages.

### Keep the free project awake
Supabase pauses free projects after about a week with no activity. Normal site traffic prevents this. For quiet winters, a scheduled ping can be added later.

## Development
```sh
python3 -m http.server 8000        # then open http://localhost:8000/tests/preview.html (mock data, no Supabase needed)
npm install && npm run test:sql    # schema and permission tests (in-memory Postgres)
cd tests/ui && npm install && npm test   # every route × role in headless Chrome against mock data
```
The preview's mock role is set with `?as=anon|user|member|admin`.

## Content migrated from the old site
`scripts/scrape/` scraped all 30 posts from 505.ca. Images and PDFs are in `content/legacy/`, and the data is in the scraped section of `supabase/seed.sql`. Resource pages are Markdown files in `content/resources/`.
