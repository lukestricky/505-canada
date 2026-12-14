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

Pushing to `main` (or running the **Deploy** workflow by hand) applies the database migrations and seed, pushes the auth settings, optionally deploys the Stripe webhook and payment links, then builds and publishes the site to GitHub Pages. Everything is driven by repository secrets and variables.

### 1. Create the accounts
- **Supabase:** create a free project. Note its project ref (Project Settings → General) and database password. Create an access token at supabase.com/dashboard/account/tokens.
- **Google OAuth:** in Google Cloud Console create an OAuth client (Web). Add the authorised redirect URI `https://<project-ref>.supabase.co/auth/v1/callback` (the workflow summary prints it).

### 2. Set secrets and variables
Settings → Secrets and variables → Actions, or use the `gh` CLI.

| Name | Kind | Required | Where to get it | Command |
|---|---|---|---|---|
| `SUPABASE_ACCESS_TOKEN` | secret | yes | Supabase account → Access Tokens | `gh secret set SUPABASE_ACCESS_TOKEN` |
| `SUPABASE_DB_PASSWORD` | secret | yes | Chosen when creating the project | `gh secret set SUPABASE_DB_PASSWORD` |
| `GOOGLE_CLIENT_SECRET` | secret | yes | Google OAuth client | `gh secret set GOOGLE_CLIENT_SECRET` |
| `SUPABASE_PROJECT_REF` | variable | yes | Supabase project settings | `gh variable set SUPABASE_PROJECT_REF --body <ref>` |
| `GOOGLE_CLIENT_ID` | variable | yes | Google OAuth client | `gh variable set GOOGLE_CLIENT_ID --body <id>` |
| `SITE_URL` | variable | no (default `https://lukestricky.github.io/505-canada/`) | Live site URL; a non-`github.io` host also writes a `CNAME` | `gh variable set SITE_URL --body https://505.ca/` |
| `SMTP_PASS` | secret | no | Resend API key (custom mail sender, because the built-in mailer is heavily rate-limited) | `gh secret set SMTP_PASS` |
| `SMTP_SENDER` | variable | with `SMTP_PASS` | Verified sender address | `gh variable set SMTP_SENDER --body noreply@505.ca` |
| `SCHEDULE_EDIT_URL` | variable | no | Google Sheet edit link, shown to admins | `gh variable set SCHEDULE_EDIT_URL --body <url>` |
| `STRIPE_SECRET_KEY` | secret | no | Stripe → Developers → API keys | `gh secret set STRIPE_SECRET_KEY` |
| `STRIPE_WEBHOOK_SECRET` | secret | no | Stripe webhook endpoint signing secret | `gh secret set STRIPE_WEBHOOK_SECRET` |
| `STRIPE_LINK_FULL`, `STRIPE_LINK_CREW`, `STRIPE_LINK_YOUTH`, `STRIPE_LINK_FAMILY` | variable | no | Stripe Payment Link URLs | `gh variable set STRIPE_LINK_FULL --body https://buy.stripe.com/...` |

### 3. Publish
1. Settings → Pages → Source = **GitHub Actions**.
2. Merge the PR into `main`, or run Actions → Deploy → Run workflow.
3. Read the run summary. It lists the Google redirect URI, the Stripe webhook URL, and any optional pieces that were skipped.

The migrations, seed and payment-link updates are safe to re-run. `supabase/config.toml` holds the auth settings (sign-up, email confirmation, Google, redirect URLs). The Google client ID/secret and `SITE_URL` are substituted from the environment.

### 4. First admin
Sign up on the site, then in Supabase → SQL Editor run once:
```sql
update profiles set is_admin = true where id = (select id from auth.users where email = 'you@example.com');
```
After that, admins promote or demote others from the site's Admin page.

### 5. Stripe (membership dues), later
1. Create one Payment Link per tier, with metadata `tier` = `full`, `crew`, `youth` or `family`. Set the `STRIPE_LINK_*` variables.
2. Set `STRIPE_SECRET_KEY` and re-run the workflow, which deploys the webhook and prints its URL.
3. In Stripe add a webhook endpoint at that URL for `checkout.session.completed`, then set `STRIPE_WEBHOOK_SECRET` and re-run the workflow.

Cash and e-transfer payments are recorded by an admin on the site's `#admin` page.

### Without GitHub Actions
```sh
supabase login && supabase link --project-ref <ref>
supabase db push -p <db-password> --remote
```
Then run `supabase/seed.sql` in the SQL Editor, put the project URL and anon key in `js/config.js`, set Site URL, Redirect URLs, Google and SMTP under Authentication in the dashboard, and for Stripe run `supabase secrets set STRIPE_SECRET_KEY=... STRIPE_WEBHOOK_SECRET=...` and `supabase functions deploy stripe-webhook --no-verify-jwt`.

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
