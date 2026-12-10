# Deployment

Target stack: **Vercel** (Next.js 16), **Supabase** (Postgres, Auth, Storage), **Resend** (email), **Anthropic API** (editorial assistant, optional). Everything below was exercised locally except the Vercel and Supabase cloud dashboards, which need the owner's accounts.

## 1. Supabase project

1. Create a project (region: choose the closest to Doha; Supabase offers Frankfurt and Mumbai, among others).
2. Apply the migrations in order. With the Supabase CLI linked to the project:
   ```bash
   supabase db push
   ```
   Or paste each file in `supabase/migrations/` into the SQL editor, in filename order. The set was verified to apply cleanly on a fresh Postgres 16 (`npm run db:check`, 34 tables).
   Migration `20261210000100_reviews_and_samples.sql` adds the `review` article kind, the `review_score` / `review_verdict` / `review_pros` / `review_cons` / `is_sample` columns and re-creates the `published_articles` view. It must run on its own (not pasted together with a later statement that inserts `kind = 'review'`): Postgres cannot use a new enum value in the transaction that added it, which is also why the seed is applied as a separate step.
3. Load the launch content: run `npm run content:build` locally, then apply `supabase/seed.sql` (SQL editor or `psql "$DATABASE_URL" -f supabase/seed.sql`). Articles are inserted as **drafts** so the editor publishes each one deliberately. Use `npm run content:build -- --publish` only for a preview project.
4. Authentication: enable Email (password and magic link) under Authentication → Providers. Set the Site URL to `https://washingtontoday.net` and add `https://washingtontoday.net/admin/auth/callback` to the redirect allow list.
5. Storage: the `media` bucket is created by migration 1300. Confirm it is public-read in the dashboard.
6. The first user to sign in becomes **admin** automatically (migration 0200); every later user starts as **contributor** and is promoted at `/admin/users`.

## 2. Environment variables

Copy `.env.example` and fill in:

| Variable | Notes |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://washingtontoday.net` |
| `CONTENT_SOURCE` | `supabase` in production |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | From Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only. Used by cron, newsletter and form routes |
| `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_REPLY_TO` | Verify the sending domain in Resend first (SPF, DKIM, DMARC) |
| `ANTHROPIC_API_KEY`, `AI_MODEL_DEFAULT`, `AI_MODEL_FAST` | Optional; the AI panel hides itself without a key |
| `CRON_SECRET` | Long random string (`openssl rand -hex 32`); previews and newsletter links use database tokens, not a signing secret |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional; GA4 loads only after cookie consent |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console meta tag value |

Never add the service-role key with a `NEXT_PUBLIC_` prefix.

## 3. Vercel

1. Import the repository, framework preset Next.js, root directory `/`.
2. Add the environment variables above for Production and Preview. For Preview deployments you may set `CONTENT_SOURCE=seed` so previews need no database.
3. Scheduled jobs. `vercel.json` defines **no crons**, so the project imports on the free Hobby plan (Hobby allows one run a day per cron; the project's jobs want every 5–15 minutes). Two endpoints exist for a scheduler to call with `Authorization: Bearer $CRON_SECRET`:
   - `GET /api/cron/publish` publishes articles whose scheduled time has passed and revalidates the site.
   - `GET /api/cron/digest` sends newsletter issues that are due.

   **Nothing calls them on a timer at the moment** (stopped at the owner's request on 10 December 2026). An editor publishes by pressing **Publish** in the CMS and sends newsletters with **Send now**; "Schedule" and timed digests wait until something calls the endpoints. To automate later, choose one:
   - **GitHub Actions** (free, every 5 minutes): `.github/workflows/cron.yml` is in the repository with its schedule commented out. Uncomment the `schedule:` block and add two repository secrets in GitHub (Settings → Secrets and variables → Actions): `SITE_URL` (the live site, no trailing slash) and `CRON_SECRET` (the same value as in Vercel). It can also be run by hand from the Actions tab.
   - **Hobby, daily**: add to `vercel.json` `"crons": [{ "path": "/api/cron/publish", "schedule": "0 3 * * *" }]`. Vercel runs it once a day, at some point in that hour.
   - **Pro**: add `vercel.json` crons with `*/5 * * * *` for publish and `*/15 * * * *` for digest.
4. Domains: add `washingtontoday.net` and `www.washingtontoday.net`, redirect `www` to the apex.
5. Image optimisation: the public site uses `next/image` for company screenshots; `next.config.ts` already allows images from `*.supabase.co` and YouTube thumbnails.

## 4. After the first deploy

- Sign in at `/admin/login` (first user becomes admin), then set the real owner name on Settings → Ownership and publish the About pages.
- Submit `https://washingtontoday.net/sitemap.xml` and `/news-sitemap.xml` in Google Search Console; add the site in Google Publisher Center and Bing Webmaster Tools.
- Confirm `/feed.xml`, `/ar/feed.xml`, `/robots.txt`, `/manifest.webmanifest` respond.
- Send a newsletter test from Newsletters → Send test before sending to real subscribers or enabling a digest scheduler.

## 5. Local database check

```bash
npm run db:check
```

Requires a local Postgres (`psql`). Overrides: `DB_CHECK_ADMIN_URL`, `DB_CHECK_URL`, `PSQL`. The script drops and recreates `newschannel_check`, applies `supabase/local-stubs.sql` (stand-ins for Supabase's `auth` and `storage` schemas), every migration and the seed, then prints the table count.

## 6. Rollback and backups

Supabase keeps daily backups on the Pro plan; enable point-in-time recovery for the production project. Vercel keeps every deployment; promote a previous one to roll back the application. Migrations are forward-only; write a new migration to undo a change.
