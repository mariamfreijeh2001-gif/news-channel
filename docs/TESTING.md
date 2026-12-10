# Testing record

Date: 6 December 2026. All results below were produced in this repository at the commit that carries this file.

## Automated checks

| Check | Command | Result |
|---|---|---|
| TypeScript | `npm run typecheck` | 0 errors |
| ESLint | `npm run lint` | 0 errors, 0 warnings |
| Content validation | `npm run content:build` | OK: 48 articles (34 English, 14 Arabic drafts; 11 of them labelled sample content, including 4 scored reviews), 8 companies (7 group companies plus the sample Euro AI profile), 2 authors, 16 pages (8 English, 8 Arabic), 3 newsletters, 3 sample testimonials |
| Unit tests (Vitest) | `npm run test` | 33 passed in 4 files |
| End-to-end smoke (Playwright) | `npm run test:e2e` | 7 passed |
| Production build | `npm run build` | Succeeds; 42 pages pre-rendered, article and category pages static with 5-minute revalidation |
| Database migrations + seed | `npm run db:check` on local Postgres 16 | 14 migrations and `seed.sql` apply cleanly; 34 tables |

## What the unit tests cover (`tests/unit`)

- `utils.test.ts`: locale path building (English unprefixed, Arabic under `/ar`), absolute URLs, article paths, bilingual field picking, slugs for Latin and Arabic, truncation, HTML stripping.
- `home.test.ts`: the homepage assembly rules in `src/lib/content/shared.ts`: newest featured story leads, nothing repeats above the fold, secondary fills featured-first, only categories flagged for the homepage get a band, kind grouping for interviews and opinion, CMS placements override the defaults; list filtering and pagination clamping.
- `seed.test.ts`: guards on the generated launch bundle: unique slugs per locale, disclosure set on every story that names a group company, SEO title and description lengths, sources on every reported story, a credited cover on every article, menu links point at routes that exist, and the per-month share of group-company stories (printed; see note below).
- `request.test.ts`: honeypot, minimum fill time and link-stuffing checks for public forms, the in-memory rate limiter, referrer host parsing.

## What the smoke tests cover (`tests/e2e/smoke.spec.ts`)

Homepage renders with masthead, lead and navigation and carries the Arabic hreflang link; `/ar` is `dir="rtl"` `lang="ar"`; an article page carries Article JSON-LD and a canonical; feeds, sitemaps, robots and favicon return 200; unknown URLs return 404; `/admin` without a database returns the setup screen rather than an error; the subscribe endpoint swallows honeypot submissions with a bland 200 and rejects malformed input with 400.

Run against a server you started yourself with `E2E_BASE_URL=http://localhost:3100 npm run test:e2e`. In this container Chromium is at `/opt/pw-browsers/chromium`; pass `PW_CHROMIUM=/opt/pw-browsers/chromium` there.

## Database behaviour verified by hand on the scratch database

- `publish_due_articles()` moved an article with `status='scheduled'` and a past `scheduled_for` to `published` and stamped `published_at`.
- The status trigger wrote an `editorial_events` row and the revision trigger wrote an `article_revisions` snapshot for every article inserted by the seed (30 revisions, 32 events after the test).
- `record_page_view(...)` inserted a view and `trending_articles('en', 7, 3)` returned it ranked.
- `similar_articles(...)` returned matches from the full-text index; `check_rate_limit(...)` counted within the window.
- The `articles_scheduled_needs_date` constraint refuses `scheduled` without `scheduled_for`, which is what the admin action sets.

## Visual check

Sixteen screenshots are in `docs/screenshots/` (desktop and mobile, English and Arabic, homepage, section, latest, article, scored review, company profile, reviews, search, newsletter, about, 404, admin setup screen), retaken on 10 December 2026 after the news-portal restyle. They were taken from the production build in seed mode with Playwright at 1280 px and 390 px widths.

## Visual QA pass (10 December 2026)

`scratch/qa.mjs` opened twelve page types at 1440, 1024 and 390 px in both languages plus an article and a scored review per language, scrolled each page to trigger lazy images, and recorded console errors, responses of 400 or above and horizontal overflow. Result: no problems detected. The database check (`scripts/db-check.sh`) applied all fifteen migrations and the seed to a scratch Postgres 16 database: 34 tables, review scores and sample flags present.

## Known gaps

- The CMS (`/admin`) was type-checked, built and its database layer verified, but it has not been driven end-to-end in a browser against a live Supabase project; that needs the owner's Supabase credentials. First task after deployment: sign in, create an article, move it through review, publish, and check the homepage.
- The four Arabic articles and eight Arabic pages are AI-assisted translation drafts that a native Arabic editor must review before publication; RTL article rendering was checked with them (`/ar/company-news/introducing-washington-today` and the Arabic policy pages return 200 and render right-to-left).
- Newsletter sending with Resend and the AI assistant were not called with real keys.
- The seed bundle's December 2026 stories are 68% group-company stories, above the 40% monthly cap in the editorial standards; `seed.test.ts` prints the share instead of failing, by decision (see `docs/DECISIONS.md`).
