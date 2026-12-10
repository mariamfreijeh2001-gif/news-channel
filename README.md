# Washington Today — publication platform

A bilingual (English / Arabic) technology and business publication for **washingtontoday.net**, reported from Doha. This repository holds the public site, the newsroom CMS, the database schema, the launch content package and the project study.

| Area | Where |
|---|---|
| Public site (Next.js 16, App Router) | `src/app/[locale]` |
| Newsroom CMS (`/admin`) | `src/app/admin`, `src/lib/admin` |
| API routes (forms, newsletter, cron, AI) | `src/app/api` |
| Database (Supabase / Postgres) | `supabase/migrations`, `supabase/seed.sql` |
| Launch content (24 real drafts plus 10 labelled sample items, 8 company profiles, 8 policy pages, 3 newsletters, templates) | `content/` |
| Project study, editorial strategy, screenshots | `docs/` |
| Record of progress, decisions, outstanding owner inputs | `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/OUTSTANDING.md` |

## Quick start (no database needed)

The site can run entirely from the committed content bundle, which is how previews and tests work.

```bash
npm install
cp .env.example .env.local        # CONTENT_SOURCE=seed is already set
npm run content:build             # validates content/ and writes content/generated/content.json + supabase/seed.sql
npm run dev                       # http://localhost:3000 (English) and /ar (Arabic)
```

The CMS at `/admin` shows a setup screen in seed mode. To run it, configure Supabase as described in `docs/DEPLOYMENT.md`.

## Commands

| Command | What it does |
|---|---|
| `npm run content:build` | Validates every file under `content/` against the schema, renders Markdown, generates news-graphic covers, writes the seed bundle and `supabase/seed.sql`. Fails on bad front matter, short bodies, missing sources or over-long SEO fields. Add `-- --publish` to seed articles as published rather than drafts. |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run test` | Vitest unit tests (`tests/unit`) |
| `npm run test:e2e` | Playwright smoke tests (`tests/e2e`), starts the production server in seed mode |
| `npm run db:check` | Replays all migrations and the seed on a scratch local Postgres |
| `npm run build` / `npm start` | Production build and server |
| `node scripts/make-icons.mjs`, `node scripts/make-og.mjs` | Regenerate favicons and the default Open Graph image from the brand SVGs |

## How content flows

```
content/*.md, *.yaml ──content:build──▶ content/generated/content.json ──▶ SeedRepository (CONTENT_SOURCE=seed)
                                      └▶ supabase/seed.sql ──▶ Postgres ──▶ SupabaseRepository (production)
```

Both repositories implement the same `ContentRepository` interface (`src/lib/content/repository.ts`), so every page renders identically from either source. In production the CMS writes to Postgres and the public pages read from it with row-level security.

## Editorial rules enforced by the code

- Any article that lists a group company is labelled with the owned-company disclosure box and excluded from "Trending".
- Reviews and testimonials are shown only when `consent_on_file` is true and an editor has approved them.
- The AI assistant (`/admin` article editor) only produces suggestions; nothing it writes is published without a person saving and an editor approving the article.
- Scheduled publishing, revisions, corrections and status changes are recorded by database triggers and the activity log.

See `docs/editorial/editorial-workflow-and-standards.md` for the full policy and `docs/study/00-project-study.md` for the complete project study.
