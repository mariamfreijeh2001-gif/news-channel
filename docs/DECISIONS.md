# Decision log

Decisions taken while building the platform, with the reasons, so they can be revisited deliberately. Dated 6 December 2026 unless noted.

## Product and editorial

1. **Build a new publication, not a replica of any existing site.** The brief said the existing washingtontoday.net must not be replicated. Nothing was copied from it; the research in `docs/study/01-reference-and-competitor-analysis.md` was used only to extract principles.
2. **Owned-company coverage is disclosed in the page, not in a footnote.** Every article with `disclosure: owned` renders a labelled box above the body (`src/components/editorial/disclosure-box.tsx`), the kicker shows "From the group" in newsletters, and such stories are excluded from Trending. This is the single most important trust mechanism for an owner-funded publication.
3. **The 40% monthly cap on group-company stories stands, with a documented launch exception.** The launch package is 17 of 25 December stories about the group. The first weeks of an owned publication naturally explain its owner's products; the cap is enforced from January 2027 and the monthly review publishes the share. The test prints the share rather than failing so the number stays visible.
4. **No fabricated people, quotes, reviews, customers or coverage.** The byline on launch drafts is "Washington Today Editorial Desk" with a note that opinion pieces must carry a real signatory before publication. `content/reviews/` is empty because no customer has given consent; the reviews pages show an honest empty state. Customer-story slots in the calendar are conditional.
5. **Facts the research could not verify are flagged, not deleted.** Each draft carries `review_notes` listing what the editor must confirm. These are collected in `docs/OUTSTANDING.md`.
6. **Typographic covers instead of stock or AI imagery.** `scripts/build-seed.ts` generates an SVG cover from the headline for any article without a real image. Company screenshots are used where they exist, always captioned as demonstration data where applicable.
7. **Arabic is a first-class edition, launched with the chrome and policy pages translated and the articles following.** Article translations are a CMS action (`createTranslation`) so each Arabic version is its own reviewed article, not a machine mirror. See `docs/OUTSTANDING.md` for the translation queue.

## Design

8. **Branding direction A ("The Broadsheet") is implemented.** Newsreader serif headlines, Instrument Sans for interface, Noto Naskh Arabic / Noto Kufi Arabic for Arabic, paper background, maroon accent (#8a1538), hairline grids rather than cards. Directions B and C are documented in `docs/study/00-project-study.md` section 2 for the owner to choose; switching means changing the tokens in `src/styles/globals.css` and the wordmarks.
9. **All fonts are open-source and self-hosted** (`@fontsource-variable`), so no third-party font requests and no licensing cost.
10. **RTL through CSS logical properties**, not a mirrored stylesheet. One layout serves both directions; `html[dir]` is set per locale.

## Architecture

11. **Next.js 16 App Router with a repository adapter.** `ContentRepository` has two implementations: `SeedRepository` (reads `content/generated/content.json`) and `SupabaseRepository`. Previews, tests and a cold start without a database all work from the seed; production reads Postgres. The homepage assembly rules live in one shared function so both sources behave identically.
12. **Supabase with row-level security as the authority.** The public site reads only published rows through RLS; the service-role key is used only in server routes that must write without a user (cron, newsletter, public forms). Roles are contributor < writer < editor < admin, ranked in SQL (`role_rank`) and mirrored in TypeScript (`atLeast`).
13. **Content is authored as Markdown with YAML front matter and validated by a build step.** The editor can keep writing in files during the first weeks, or in the CMS once it is live; both reach the same tables. The build fails on missing sources, short bodies, bad slugs or over-long SEO fields.
14. **Scheduled publishing is a database function called by a cron, not application state.** `publish_due_articles()` runs every five minutes from Vercel Cron; it also works from any other scheduler and from the SQL editor.
15. **No reader cookies.** Readership is counted with a daily-rotating visitor hash; GA4 loads only after explicit consent and the consent is stored in localStorage. This satisfies Qatar's PDPPL and the EU rules without a cookie wall for anonymous readers.
16. **Forms are protected by a honeypot, a minimum fill time, link-count limits and rate limits** (database-backed in production, in-memory in seed mode) rather than a third-party CAPTCHA, which would add scripts and cookies.
17. **Newsletter is double opt-in with one-click unsubscribe (RFC 8058 headers).** Sending goes through Resend; issues are composed in the CMS from published stories.
18. **The AI assistant is suggestions-only.** `src/lib/ai/assistant.ts` offers headlines, summary, SEO fields, outline, proofread, translation draft, captions, newsletter blurb, social posts, fact-check questions and a research brief. Only "translate" can insert into the body, and still as a draft that goes through review. Every call is logged to `activity_logs`. Model names are configured by environment variable.
19. **Social embeds use official oEmbed/iframe endpoints only**; no scraping. API tokens for cross-posting are optional environment variables for a later phase.
20. **The seed inserts articles as drafts** so that publication on the live site is always an editor's action. `--publish` exists for preview projects.

## Changes made at the owner's instruction (10 December 2026)

21. **Only group companies appear on the site.** Four companies that an earlier draft had treated as part of the group turned out to be unrelated personal projects of the owner. Every profile, image, article, newsletter item, template example and document passage about them was removed, and the branch history was rewritten into a fresh commit so that no trace remains in the repository. Six launch stories went with them. Clinic Manager stays, described as "built by the publisher's group" until the owner names the developing company.
22. **Clearly labelled sample content fills the gap.** The owner asked for dummy data in the meantime. A fictional company, "Euro AI", with five sample stories, one Arabic sample, sample updates and sample testimonials was added. Every item carries `is_sample: true`, the `sample-content` tag and a review note, and is a draft (see item 28 for how it is labelled on the page). It must be deleted before launch; `docs/OUTSTANDING.md` B6 tracks that.
23. **Generated cover artwork no longer repeats the headline.** The first design put the headline inside the cover image, so it appeared twice on every layout. Covers now carry the section, a large initial glyph (the first word in Arabic), a hairline grid and the masthead, with the accent bar fixed in the margin so it never crosses type.
24. **The section navigation wraps instead of scrolling.** A horizontal scrollbar appeared on desktop widths under 1400 px; the list now wraps onto a second line at medium widths and tightens its spacing.

25. **The site is presented as a news portal, not a literary broadsheet.** The owner asked for "a news channel" look modelled on the reference website. That website could not be fetched from the build environment (its domain is outside the environment's network allow-list), so the restyle follows the conventions of mainstream news portals: dark utility bar with a trending ticker, bold sans-serif headlines, 16:9 thumbnails with category chips, relative timestamps, a "Latest" rail, "Most read", section blocks and a dark footer. Once the reference site is reachable the layout will be compared against it and adjusted.
26. **The companies directory is no longer listed on the homepage or in the footer.** The owner does not want the group companies listed as a feature of the site. The profile pages remain reachable for disclosure purposes (ownership page, disclosure boxes) and the directory route is kept for that reason only.
27. **Editorial product reviews carry a score.** Articles of kind `review` have a 0–10 score with one decimal, a one-line verdict, pros and cons, and emit schema.org Review data. Scores are the reviewer's and are never supplied by the company reviewed; the reviewer's disclosure sits on every review of a group product.
28. **Sample content is labelled by metadata, not by apologetic prose.** Earlier sample stories explained inside the text that they were fictional, which made the site look fake. Sample items now carry `is_sample: true`, the `sample-content` tag and a review note; the page renders a slim "Sample article for demonstration" notice from the flag, and the copy itself reads like ordinary newsroom writing. Attribution is to roles, never to named people, so no fictional identity can be mistaken for a real one. The rule that nothing sample may be published stands.

## Things deliberately left out

- Comments on articles: moderated letters to the editor replace them, which suits a small team and avoids spam moderation at launch.
- Paywall or membership: not in scope for launch; the schema does not preclude it.
- A visual page builder: the homepage is driven by editorial rules plus explicit placements in the CMS, which is what the reference publications do.
