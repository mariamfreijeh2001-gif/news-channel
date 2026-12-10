# Washington Today: Project Study

**Date:** 6 December 2026
**Status:** Final study of the implemented platform (Phase 0 complete; repository at commits `7a5765f` and `e37b33e`, both dated 6 December 2026). Written for the owner and the launch team. Every statement about the code refers to a file in this repository; every statement about the companies comes from `docs/study/02-company-and-product-inventory.md` or `content/companies/*.yaml`, with unverified items marked as such. Where the repository does not settle a question, the study says "to be confirmed".

**Companion documents:** `docs/study/01-reference-and-competitor-analysis.md` (reference publications and design patterns), `docs/study/02-company-and-product-inventory.md` (what we know about the group), `docs/study/research-notes-seo-and-tech.md` (SEO and platform research), `docs/DECISIONS.md` (twenty recorded decisions), `docs/TESTING.md`, `docs/DEPLOYMENT.md`, `docs/OUTSTANDING.md` (owner inputs), `docs/editorial/*` (workflow, calendar, social strategy).

---

## Executive summary

Washington Today is a bilingual (English and Arabic) online publication about technology, business and innovation, edited from Doha and owned by a Doha business group whose companies include PETIC Holding, PETIC International, Engaz Energy, Al Khalejia Alduwaliya, LA EDEL and Lusail Corp, and whose software product is Clinic Manager. The domain, washingtontoday.net, is fixed by the owner. The purpose of the project was to design and build the publication from scratch: a public website, a content management system for a small editorial team, a newsletter, a companies directory, a reviews and testimonials channel, and the editorial rules that let an owned-media title be read as honest.

The platform has been built and is in this repository. It is a Next.js 16 application with a Supabase (Postgres) database, deployable to Vercel, sending email through Resend, with an optional Anthropic-powered writing assistant for staff. The code, the schema (34 tables across fourteen SQL migrations), the design system, thirty launch drafts, eight policy pages, eleven company profiles, three newsletter drafts, a 90-day calendar and the editorial standards all exist and pass the project's own checks (`docs/TESTING.md` records typecheck, lint, 26 unit tests, 7 end-to-end smoke tests, a successful production build of 42 pages, and a migration replay that produces 34 tables).

The positioning, argued in section 1, is deliberately not "a Gulf TechCrunch". The regional market already has press-release-driven business dailies and licensed international brands; what it lacks is explanatory, evidence-led coverage written by people who build software and run businesses in Qatar. The owned companies are treated as a source of material and of expertise, not as the subject of the publication. The rules that make that credible are encoded in the software: every story that mentions an affiliated company must carry a disclosure (`scripts/build-seed.ts` refuses to build otherwise, and the editor in `src/components/admin/article-editor.tsx` disables the Publish button); owned stories are excluded from the "Most read" list; the Company News section is hidden from the homepage; and the standards cap owned-company stories at 40 per cent of a month's output. The launch package exceeds that cap (17 of 25 December stories are owned-company stories) and this is recorded as a one-time exception in `docs/DECISIONS.md`.

Three branding directions are documented in section 2. Direction A, "The Broadsheet" (Newsreader serif headlines, Instrument Sans for interface text, paper #f7f5f0, ink #121212, Qatar-maroon accent #8a1538, hairline rules rather than cards, typographic covers), is the one implemented. Directions B ("The Signal") and C ("The Journal") are described in enough detail for the owner to choose; switching is a matter of changing the tokens in `src/styles/globals.css` and the wordmarks in `public/images/brand/`.

The name is the project's largest brand risk. "Washington Today" tells a first-time reader to expect a Washington, D.C. news title. The implementation answers this with the masthead line "Doha edition", the tagline "Technology, business and innovation, reported from Doha for the world", and an About page that states plainly that the title takes its name from its domain and has no connection with any organisation in Washington. This study recommends that the owner accept that framing as permanent and never allow the name to be explained away as a coincidence.

What stands between the repository and a launch is not code. It is a short list of owner inputs, collected in `docs/OUTSTANDING.md` and summarised in section 14: the legal publishing entity (confirmed on 7 December 2026 as PETIC Holding), a named editor and signatories for the opinion pieces, confirmation of which directory companies are genuinely part of the group, hosting and email accounts, social-media handles, approval of the policy pages, and per-story sign-off on facts that the research could not verify (Clinic Manager pricing, Web Summit participation). The study also records, without softening, that no customer testimonial exists today: the reviews pages ship with an honest empty state and the templates to collect real consented testimonials later.

Estimated running cost at launch is in the range of US$70–180 a month for infrastructure (all figures in section 12 are estimates to be confirmed against current price lists), plus the people: an editor, a writer, an Arabic editor or translator and a part-time developer. The roadmap in section 10 proposes a soft launch in the week of 8 December 2026, a first 90 days focused on cadence and distribution, and growth phases for Arabic parity, video, events and memberships only once the publication has demonstrated that readers return.

---

## 1. Concept and positioning

### 1.1 What the publication is

Washington Today is a small, bilingual, editorially independent publication about technology, business and innovation in the Gulf and the wider world, published from Doha and owned by a group of operating companies. The repository defines it in `content/settings.yaml`: name "Washington Today" / "واشنطن توداي", tagline "Technology, business and innovation, reported from Doha for the world.", edition line "Doha edition", publishing address "Doha, Qatar", and a newsletter called "The Briefing" / "الموجز" sent "Every Tuesday and Thursday". The footer adds the line "Reported from Doha and Beirut." (`src/messages/en.json`, key `site.madeIn`), reflecting the publication's two desks; the owner should confirm the wording of that line before launch.

The publication is organised into eleven sections (`content/categories.yaml`): Technology, Artificial Intelligence, Business, Startups, Healthcare Technology, Innovation, Digital Transformation, Middle East & GCC, Interviews, Opinion, and Company News. The last of these is marked `show_on_home: false`: stories about the owner's companies have a home, but that home is not the front page.

### 1.2 Why not a copy of TechCrunch, Wired, The Verge or Forbes

The reference study (`docs/study/01-reference-and-competitor-analysis.md`, sections 1–3) examined the large English-language technology and business titles and concluded that each of them is defined by something Washington Today cannot or should not replicate.

TechCrunch is a funding-round wire for Silicon Valley with a conference business attached; its authority comes from volume and from access to venture capital, neither of which a Doha title with two writers can imitate. Wired's identity is long-form cultural writing and a distinctive, expensive visual language; attempting that with a small team produces a thin imitation. The Verge is a consumer-electronics review house with a bold design system built around product photography and video; the group's companies do not make consumer products and the publication does not review hardware. Forbes is a contributor network and a lists business, and its model (hundreds of outside contributors, "Forbes Councils", licensed regional editions) is exactly the model that section 7 of the reference study identifies as having eroded reader trust.

Section 8 of the reference study is blunter still: it catalogues the "AI-slop tells" that readers now recognise instantly (interchangeable stock imagery, headline inflation, listicles with no reporting, invented quotes, uniform article length), and concludes that a new title's only durable advantage is to look and read like it was made by particular people in a particular place. The design system and the style guide (`content/STYLE-GUIDE.md`) follow from that: British spelling, a banned list of marketing adjectives, a requirement that every non-opinion story cite its sources, and a visual system with no stock photographs at all.

### 1.3 The regional gap

Section 4 of the reference study maps the regional landscape: pan-GCC business titles based in Dubai (Arabian Business, Gulf Business, AGBI, Wamda, Forbes Middle East, Entrepreneur Middle East, MIT Technology Review Arabia, Inc. Arabia) and Qatar's own dailies (The Peninsula, Gulf Times, Qatar Tribune, Doha News, QNA). Its conclusion is that most Qatar technology and business coverage is press-release journalism relayed from QNA, and that there is "an open lane for explanatory, data-literate, English-first coverage with Arabic summaries". The same section records the November 2026 report that AGBI, the best-designed of the regional business sites, is set to close because its parent withdrew funding: a warning that quality alone does not pay for a newsroom, and an argument for the owned-media model in which the publication is funded by a group that wants a credible voice rather than by advertising it must chase.

### 1.4 How owned media stays credible

Section 5 of the reference study examines six corporate-newsroom patterns (from the brand-journalism model of large technology companies to the separately branded editorial subsidiaries of consultancies) and section 7 summarises the trust frameworks that readers and search engines now use: the Trust Project indicators, the Journalism Trust Initiative, Google's experience-expertise-authoritativeness-trust guidance and the SPJ code. The recommendation that emerged, recorded as decisions #1 to #4 in `docs/DECISIONS.md`, is that an owned title is credible if and only if it is more transparent than an independent one would need to be. The implementation enforces that at four levels:

| Level | Rule | Where it lives |
|---|---|---|
| Disclosure | A story that mentions an affiliated company cannot have `disclosure: none`. | `scripts/build-seed.ts` validation; `src/components/admin/article-editor.tsx` disables Publish; `src/components/disclosure-box.tsx` renders the notice linking to `/about/ownership`. |
| Prominence | Owned stories never appear in "Most read"; Company News is not shown on the homepage. | `src/app/[locale]/page.tsx` filters trending; `content/categories.yaml` sets `show_on_home: false`. |
| Volume | Owned-company stories capped at 40 per cent of a month's output. | `docs/editorial/editorial-workflow-and-standards.md`; `tests/unit/seed.test.ts` reports the share per month. |
| Policy | Public pages for editorial standards, ownership and funding, corrections, team and contact, linked from every footer and referenced in structured data. | `content/pages/*.md`; `src/lib/seo/jsonld.ts` (`publishingPrinciples`, `ownershipFundingInfo`, `correctionsPolicy`, `ethicsPolicy`). |

The ownership page (`content/pages/ownership.md`) states that there is no advertising at launch, that owned stories are excluded from "Most read" and capped at 40 per cent, and that the legal name and registration of the publishing entity are placeholders to be confirmed. The opinion piece "Owned media can be honest" (`content/articles/owned-media-can-be-honest-if-it-is-honest-about-being-owned.md`) makes the public argument in the publication's own voice.

### 1.5 What success looks like

The 90-day calendar (`docs/editorial/90-day-publishing-calendar.md`) sets the only quantitative targets in the repository: 1,500–3,000 sessions and 150 confirmed subscribers in December 2026; 4,000–7,000 sessions and 400 subscribers in January 2027; 8,000–12,000 sessions and 700 subscribers in February 2027. These are planning numbers, not commitments. The qualitative test proposed by the reference study is simpler: whether a reader who discovers that the publication is owned by the companies it sometimes writes about feels informed rather than deceived.

---

## 2. Naming and branding directions

### 2.1 The name

"Washington Today" was not chosen by this project. The domain washingtontoday.net belongs to the owner and is the fixed constraint around which the brand had to be built. The reference study, section 8, raised the point directly: the name signals a Washington, D.C. news outlet, sits in the same mental category as the Washington Examiner, Washington Times and Washingtonian, and will produce a measurable share of visits from people looking for American political news who leave within seconds. For search engines the risk is a mismatch between the brand name and the content that may slow the recognition of the site as an authority on Gulf technology.

The project's answer, implemented and recommended as permanent, has three parts:

1. **A masthead edition line.** The site header shows the date and the words "Doha edition" ("طبعة الدوحة" in Arabic) beside the wordmark (`src/components/layout/site-header.tsx`, reading `settings.edition` from `content/settings.yaml`). A reader sees where the paper is from before reading a headline.
2. **A tagline that names the place.** "Technology, business and innovation, reported from Doha for the world." is the default tagline in `src/lib/content/defaults.ts` and appears under the wordmark in italic and in the default Open Graph image generated by `scripts/make-og.mjs` ("Reported from Doha for the world").
3. **An About page that explains the name.** `content/pages/about.md` says the publication takes its name from its domain and is not affiliated with any organisation in Washington, D.C.

The study recommends against two tempting alternatives. Do not rename the publication to something like "Doha Today" while keeping the domain: the mismatch between URL and masthead would be worse than the current one. Do not lean into the Washington reference with policy coverage of the United States; the publication has no reporting capacity there and the association would become a liability.

The Arabic rendering "واشنطن توداي" (a transliteration, not a translation) is used throughout (`content/settings.yaml`, `src/components/layout/wordmark.tsx`, `public/images/brand/wordmark-ar.svg`). A translated name ("واشنطن اليوم") was considered and set aside because it would create two brands; the owner may wish to confirm this preference.

### 2.2 Three directions

The brief asked for three branding directions so that the owner can choose with the alternatives in view. Direction A is implemented in the repository. Directions B and C are documented here to the same level of detail; neither exists in code.

#### Direction A: "The Broadsheet" (implemented)

**Idea.** A serious daily newspaper transposed to the screen: ink on paper, one accent colour, type as the primary image, hairline rules instead of boxes. The visual argument is that the publication is edited, not generated.

**Masthead.** A text wordmark set in Newsreader (optical size 72, semibold, tracking -0.03em) with a short maroon bar beneath it; in Arabic the same bar under "واشنطن توداي" set in Noto Kufi Arabic (`src/components/layout/wordmark.tsx`, `public/images/brand/wordmark.svg`, `wordmark-ar.svg`). Date and "Doha edition" sit on the top rule; a horizontal navigation of the eleven sections sits between two ink-coloured rules (`site-header.tsx`, class `border-y`). The monogram for favicons and social avatars is a "WT" mark with the same maroon bar (`public/images/brand/mark.svg`, `favicon.svg`).

**Type pairing.** English: Newsreader Variable for headlines, deks, pull quotes and article body; Instrument Sans Variable for kickers, metadata, navigation, captions, tables and subheadings inside the body. Arabic: Noto Naskh Arabic Variable for headlines and body (the serif role), Noto Kufi Arabic Variable for navigation, kickers and subheadings (the sans role). All four are self-hosted through `@fontsource-variable` packages (`package.json`) and declared as `--font-serif`, `--font-sans`, `--font-arabic`, `--font-arabic-sans` in `src/styles/globals.css`. When `dir="rtl"` the stylesheet swaps the families and enlarges body text from 1.0625rem to 1.1875rem with a 1.9 line height, following the 10–15 per cent rule for Arabic legibility noted in the reference study (section 4.4).

**Palette** (`src/styles/globals.css`, `@theme`):

| Token | Hex | Use |
|---|---|---|
| paper | #f7f5f0 | page background |
| paper-deep | #efece4 | inline code, recessed panels |
| surface | #ffffff | form fields, admin cards |
| ink | #121212 | text, strong rules |
| ink-soft | #3a3a3a | deks, block quotes |
| muted | #6b6760 | metadata, captions |
| rule | #d9d5ce | hairlines |
| rule-strong | #b9b3a8 | emphasised hairlines |
| accent | #8a1538 | the maroon of the Qatari flag: links on hover, drop caps, disclosure border, progress bar |
| accent-deep | #6a0f2b | pressed states |
| accent-soft | #f3e4e9 | selection, notices |
| data | #1f4e79 | charts and tables |
| success / warning / danger | #1f6b45 / #8a5a00 / #a1261f | admin status colours |

**Grid.** A 1280px container (`--container-site: 80rem`) with 20px gutters on small screens and 32px from 768px; a 680px measure for article bodies (`--container-measure: 42rem`). Homepage bands use two-, three- and four-column arrangements separated by hairlines; the `hairline-x` utility draws a one-pixel vertical rule between columns. Cards, shadows and rounded containers are avoided on the public site (decision #8 in `docs/DECISIONS.md`); they are used only in the admin.

**Image policy.** No stock photography and no generated people. Stories receive either a real screenshot of the product being discussed, captioned as demonstration data where the data is fictional, or a typographic cover generated at build time from the headline by `typographicCover()` in `scripts/build-seed.ts` (1600×1067 SVG, paper background, five to eight hairlines positioned from an MD5 of the slug, a 14-pixel maroon bar, the kicker in uppercase, the title wrapped over up to four lines in Newsreader or Noto Naskh, section and site name in the footer). Twenty of the thirty launch drafts use typographic covers (`public/images/covers/`); the rest use screenshots in `public/images/companies/`. The build gives each cover the credit "Washington Today" and the licence "Publication artwork".

**Tone of voice.** Measured, specific, plain. Headlines are declarative sentences without clickbait constructions; deks summarise the argument; the first paragraph answers "what happened and why it matters". `content/STYLE-GUIDE.md` bans a list of marketing adjectives and requires sources for every claim.

**What it says.** "We are a newspaper that happens to be on the web, published by people who know their subject, and we are not trying to sell you anything on this page."

**Risks.** It can read as austere to audiences used to image-heavy Gulf media; it relies on good headlines because the headline is the picture; it is less distinctive in social feeds where a photograph outperforms type. The mitigations are the typographic covers (which at least guarantee an on-brand image for every share), the dynamic Open Graph image route (`src/app/[locale]/[category]/[slug]/opengraph-image.tsx`), and the rule that product stories use real screenshots.

#### Direction B: "The Signal" (documented, not implemented)

**Idea.** A terse, data-forward briefing service in the manner of a financial-information terminal or a well-made newsletter. The publication reads as a stream of short, numbered items with occasional long reads.

**Masthead.** A compact grotesque wordmark in all capitals with a numeric element: the issue number or the date in tabular figures (for example "WASHINGTON TODAY · No. 0142 · 06.12.2026"). The Arabic wordmark would be set in a geometric Arabic sans (IBM Plex Sans Arabic or Cairo) at the same cap height. Navigation is a single dense row of section names in small capitals; no horizontal rules; section names change colour on hover.

**Type pairing.** English: a compact grotesque with tabular numerals for everything, with a condensed cut for headlines (candidates: IBM Plex Sans / IBM Plex Sans Condensed, or Inter Tight for headlines with Inter for body). Arabic: IBM Plex Sans Arabic, which is drawn to match Plex Latin's weight and x-height, for both roles. One family in two widths rather than a serif-sans pairing.

**Palette.** Near-white #fbfbfa background; graphite #1b1f24 text; deep navy #1f4e79 as the single accent (the colour already reserved as `--color-data` in direction A); steel #5b6b7c for metadata; a signal green #1f6b45 and signal red #a1261f for up/down indicators in briefs; thin grey rules #e3e5e8 only inside tables.

**Grid.** A narrower 1120px container; the homepage is a two-column layout with a dense "Briefs" column of numbered items on the left (or right in Arabic) and a single long read on the other side; long-read pages use a 640px measure with wide margins carrying numbered footnotes and key facts.

**Image policy.** Images are secondary: small square thumbnails for briefs, one wide image for long reads, charts drawn in the house navy. Screenshots and charts are preferred to photographs; no stock imagery, as in A.

**Tone of voice.** Clipped and numerical. Headlines lead with the number or the entity ("Qatar venture funding +81% in 2025, QDB says"). Briefs are 80–150 words with a bold first clause. Long reads carry a "Why it matters" box.

**What it says.** "We are fast, exact and useful to people who make decisions; read us at 7 a.m."

**Risks.** The format depends on a daily or near-daily cadence of briefs, which the launch team (one editor, one writer) cannot sustain alongside three originals a week; a brief-driven homepage with three new items a week looks abandoned. The navy-and-grey palette is generic in the regional market (several business titles use it). The format also offers fewer places for the disclosure apparatus that an owned title needs. Direction B becomes viable when the team reaches a cadence of a dozen briefs a week.

#### Direction C: "The Journal" (documented, not implemented)

**Idea.** A bilingual-first cultural and business journal in which Arabic and English are equal partners on every surface. The design treats the two scripts as a single typographic system rather than as a translation layer.

**Masthead.** A dual-script masthead: "Washington Today" and "واشنطن توداي" set at matching optical sizes and stacked or set side by side, with the Arabic in Noto Kufi Arabic display weight and the English in a humanist serif chosen for its compatibility with Kufi proportions (candidates: Source Serif 4 or Literata). A thin gold rule separates the two. The language switch is part of the masthead rather than a utility link.

**Type pairing.** English: Source Serif 4 for headlines and body, Source Sans 3 for interface. Arabic: Noto Kufi Arabic for display and headlines, Noto Naskh Arabic for body, so that Arabic headlines have a stronger, more geometric presence than in A. Both scripts are tuned so that a bilingual spread (an English article with its Arabic translation link, or a bilingual newsletter) looks designed rather than translated.

**Palette.** A warmer sand #f4efe6 background; dark umber #2a241f text; gold #b8862b as primary accent with a muted sand-brown #a08764 for secondary rules; a deep teal #1f5f5b for links and data to avoid the gold reading as a "luxury" cliché on its own; rules in #e2d8c6.

**Grid.** A 1200px container with generous whitespace: wider gutters (40px), fewer items per band (two or three), and a strict 600px measure for body text so that Arabic, which runs longer, does not become uncomfortable. Section pages present the English and Arabic editions of each story side by side where both exist.

**Image policy.** Larger single images per story with substantial captions in both languages; architectural and documentary photography commissioned or licensed from the region; no stock imagery. Typographic covers remain the fallback.

**Tone of voice.** Reflective and essayistic. Headlines are full sentences; stories open with scene or context rather than a number. The Arabic is written, not translated, wherever possible.

**What it says.** "We are a Gulf publication first, equally at home in both languages, and we take time."

**Risks.** The format promises Arabic parity that the launch team cannot deliver (at the time of writing only four Arabic article drafts exist, none yet reviewed by a native editor; see `docs/OUTSTANDING.md` item B10), so launching in direction C would make the gap visible on every page. Gold and sand palettes are overused in Gulf branding and risk reading as a hospitality or luxury brand. The slower, essayistic tone sits awkwardly with product-update and company-news stories. Direction C is the natural destination for the Phase 3 "Arabic parity" milestone (section 10) if the owner wants the publication to become Arabic-led.

### 2.3 Comparison and recommendation

| | A: The Broadsheet | B: The Signal | C: The Journal |
|---|---|---|---|
| Status | Implemented | Documented | Documented |
| Cadence it needs | 3 originals/week | 10+ briefs/week | 2–3 long pieces/week in both languages |
| Arabic requirement | Chrome bilingual, articles as translated | Chrome bilingual | Full parity from day one |
| Distinctiveness in the GCC market | High (few serif, type-led titles) | Low | Medium |
| Fit with owned-media disclosure | High (room for boxes and notes) | Low | Medium |
| Team size at launch | Fits | Does not fit | Does not fit |

The study recommends confirming direction A for launch (`docs/OUTSTANDING.md` item A6 asks for this decision). Switching later is contained: the tokens in `src/styles/globals.css` define every colour, family and size; the wordmarks are three SVG files and one PNG in `public/images/brand/`; the typographic cover generator in `scripts/build-seed.ts` and the Open Graph image route read their colours from literal values that would need to be changed in step; `public/manifest.webmanifest` carries the theme colour #8a1538. Component structure and content would not change.

---

## 3. Site map and information architecture

### 3.1 Locales and URL scheme

The site has two locales, English at the root and Arabic under `/ar` (`src/i18n/routing.ts`: `locales: ['en', 'ar']`, `defaultLocale: 'en'`, `localePrefix: 'as-needed'`). Automatic locale detection from browser headers is disabled (`localeDetection: false`), so a reader who types the address receives the English edition and chooses Arabic by the switch in the header; this avoids the common failure in which search engine crawlers from one region are redirected away from the edition they came for. Time is rendered in Doha time (`timeZone: 'Asia/Qatar'` in `src/i18n/request.ts`). Translations are stored as separate article rows linked by `translation_group_id` (section 7), so an English story and its Arabic version have independent slugs and a `hreflang` link between them only when both exist (`src/lib/seo/metadata.ts`).

### 3.2 Public routes

All public routes live under `src/app/[locale]/` and exist in both locales.

| Route | File | Purpose |
|---|---|---|
| `/` | `page.tsx` | Homepage; nine bands (section 4.1); revalidated every 300 seconds |
| `/latest` | `[category]/page.tsx` (pseudo-category `latest`) | All published stories, newest first, 13 per page |
| `/{category}` | `[category]/page.tsx` | Section front for each of the eleven categories; page 2 onwards is `noindex` |
| `/{category}/{slug}` | `[category]/[slug]/page.tsx` | Article page; a wrong category in the URL issues a permanent redirect to the right one |
| `/{category}/{slug}/opengraph-image` | `[category]/[slug]/opengraph-image.tsx` | Generated 1200×630 social image |
| `/tags/{slug}` | `tags/[slug]/page.tsx` | Topic page |
| `/authors` and `/authors/{slug}` | `authors/page.tsx`, `authors/[slug]/page.tsx` | Masthead list and author profiles with their stories |
| `/companies` and `/companies/{slug}` | `companies/page.tsx`, `companies/[slug]/page.tsx` | Directory of companies, products and projects connected to the publisher, and profiles |
| `/reviews` | `reviews/page.tsx` | Verified testimonials and letters grouped by kind, with customer stories and interviews |
| `/reviews/submit` | `reviews/submit/page.tsx` | Public form for reviews, testimonials and letters (`noindex`) |
| `/submit` | `submit/page.tsx` | Story pitches, press releases and letters to the editor |
| `/newsletter` and `/newsletter/{slug}` | `newsletter/page.tsx`, `newsletter/[slug]/page.tsx` | Subscription page with status notices and the archive of sent issues |
| `/about` | `about/page.tsx` | Redirects to `/about/about` |
| `/about/{slug}` | `about/[slug]/page.tsx` | The eight policy pages (about, editorial-standards, ownership, corrections, privacy, terms, contact, submit-a-story) |
| `/contact` | `contact/page.tsx` | Contact page with the three editorial addresses |
| `/search` | `search/page.tsx` | Search results (`noindex`; query of at least two characters; 30 results) |
| `/feeds` | `feeds/page.tsx` | Human-readable list of RSS and Atom feeds |
| any other path | `[...rest]/page.tsx` | Looks the path up in the `redirects` table, then returns the 404 page (`not-found.tsx`) |

Routes outside the locale segment:

| Route | File | Purpose |
|---|---|---|
| `/sitemap.xml` | `src/app/sitemap.ts` | Full sitemap with both locales and alternates; revalidated hourly |
| `/news-sitemap.xml` | `src/app/news-sitemap.xml/route.ts` | Google News sitemap: stories from the last 48 hours, at most 1,000, sponsored stories excluded |
| `/feed.xml` | `src/app/feed.xml/route.ts` | RSS 2.0 (or Atom with `?format=atom`), filtered by `?lang=en|ar` and `?section={category}` |
| `/robots.txt` | `src/app/robots.ts` | Crawl rules (section 9) |
| `/manifest.webmanifest` | `public/manifest.webmanifest` | Web app manifest |

### 3.3 Sections

The eleven categories from `content/categories.yaml`, with their Arabic names and sort order:

| Slug | English | Arabic | On home |
|---|---|---|---|
| technology | Technology | التكنولوجيا | yes |
| artificial-intelligence | Artificial Intelligence | الذكاء الاصطناعي | yes |
| business | Business | الأعمال | yes |
| startups | Startups | الشركات الناشئة | yes |
| healthcare-technology | Healthcare Technology | تكنولوجيا الرعاية الصحية | yes |
| innovation | Innovation | الابتكار | yes |
| digital-transformation | Digital Transformation | التحول الرقمي | yes |
| middle-east-gcc | Middle East & GCC | الشرق الأوسط والخليج | yes |
| interviews | Interviews | مقابلات | yes |
| opinion | Opinion | رأي | yes |
| company-news | Company News | أخبار الشركات | no |

The primary menu in `content/settings.yaml` lists all eleven; the footer carries three menus: Publication (About, Editorial standards, Ownership & disclosure, Corrections policy, Our team, Contact), Participate (Newsletter, Submit a story, Letters to the editor, Share a review, Media & partnerships, RSS feeds) and Legal (Privacy, Terms, Cookie preferences). Menus are editable in the CMS (`src/app/admin/settings/page.tsx`, `saveMenu` in `src/lib/admin/settings-actions.ts`).

### 3.4 Admin routes

The CMS lives under `src/app/admin/` and is excluded from search engines by both `X-Robots-Tag: noindex` headers (`next.config.ts`) and `robots.txt`. The layout (`src/app/admin/layout.tsx`) is force-dynamic and requires a signed-in staff user; without Supabase environment variables it shows a setup screen (`src/components/admin/setup-required.tsx`).

| Route | Minimum role | Purpose |
|---|---|---|
| `/admin` | contributor | Dashboard |
| `/admin/login` | public | Sign in |
| `/admin/articles`, `/admin/articles/new`, `/admin/articles/{id}`, `/admin/articles/{id}/preview` | contributor | Article list, editor, staff preview of any status |
| `/admin/media` | contributor | Media library |
| `/admin/pages` | editor | Policy and static pages |
| `/admin/homepage` | editor | Homepage placements by slot |
| `/admin/newsletters` | editor | Compose, test and send issues |
| `/admin/companies` | writer | Company profiles, links, updates, achievements, gallery |
| `/admin/tags` | writer | Tags |
| `/admin/authors` | editor | Author profiles |
| `/admin/categories` | editor | Sections |
| `/admin/reviews` | editor | Moderation of reviews, testimonials and letters |
| `/admin/submissions` | editor | Story pitches, press releases, partnership requests |
| `/admin/subscribers` | editor (export admin) | Subscriber list, CSV export |
| `/admin/social` | editor | Social accounts and curated embeds |
| `/admin/analytics` | writer | First-party analytics |
| `/admin/redirects` | editor | Redirect rules |
| `/admin/settings` | admin | Site settings and menus |
| `/admin/users` | admin | Users and roles |
| `/admin/activity` | editor | Activity log |

The navigation and its role gates are defined in `src/components/admin/nav.tsx`.

### 3.5 API routes

| Route | Purpose |
|---|---|
| `POST /api/newsletter/subscribe`, `GET /api/newsletter/confirm`, `GET|POST /api/newsletter/unsubscribe` | Double opt-in and one-click unsubscribe |
| `POST /api/reviews` | Public review and letter submissions |
| `POST /api/submissions` | Pitches, press releases, partnership and correction requests |
| `POST /api/views` | First-party page-view beacon |
| `GET /api/cron/publish`, `GET /api/cron/digest` | Scheduled publishing and newsletter sending (Vercel cron, bearer `CRON_SECRET`) |
| `GET|POST /api/admin/media` | Media search and upload (staff) |
| `GET /api/admin/subscribers.csv` | Subscriber export (admin) |
| `POST /api/ai`, `GET /api/ai/duplicates` | Writing assistant and duplicate detection (staff) |

---

## 4. Feature specification

### 4.1 Homepage

`src/app/[locale]/page.tsx` renders nine bands from the `HomeData` object built by `buildHome()` in `src/lib/content/shared.ts`:

1. **Lead story**: the newest featured story, else the newest story; shown with cover, kicker, headline, dek, bylines.
2. **Secondary and latest**: four featured-first secondary stories beside a "Latest" list of eight and a "Most read" list from the trending RPC (7 days), with owned-company stories filtered out of trending.
3. **Editor's picks**: five stories flagged `is_editors_pick`.
4. **Section bands**: for each category with `show_on_home: true`, four stories, in one of three alternating layouts.
5. **Interviews and opinion**: three interviews and four opinion pieces.
6. **Companies**: six featured companies from the directory.
7. **Customer stories and reviews**: three customer stories and three featured reviews, each with an honest empty state when none exist.
8. **Social**: four curated social posts.
9. **Newsletter**: sign-up form with the copy "Technology, health tech and business from the Gulf, twice a week. No noise." (`src/messages/en.json`).

Editors can override the algorithmic choices through `placements` (slots `hero_lead`, `hero_secondary`, `editors_pick`, `featured_company`, `featured_interview`, `featured_customer_story`, `featured_video`, `sidebar`; `src/app/admin/homepage/page.tsx`).

### 4.2 Article page

`src/app/[locale]/[category]/[slug]/page.tsx` renders, in order: a centred header (kicker, headline, subtitle, bylines with links, published and updated times in Arabia Standard Time, reading time, a link to the translation if one exists); the cover with a "Photograph" or "Artwork" credit; a share bar (LinkedIn, X, Facebook, WhatsApp, copy link; `src/components/share-bar.tsx`); the disclosure box when `disclosure` is not `none` (`src/components/disclosure-box.tsx`, accent border, text from settings, link to `/about/ownership`); the key facts list; the body in `.prose` typography; a corrections box listing published corrections; the sources list; tags; "Companies mentioned" with an affiliated indicator; the author card; the reporting note from settings; a newsletter prompt; and four related stories. A reading-progress bar and the view beacon (`src/components/view-beacon.tsx`) are mounted on the client.

Body HTML is produced by Tiptap in the CMS or by `marked` from Markdown at build time, and is sanitised with `sanitize-html` before storage (`src/lib/admin/article-actions.ts`), with iframes allowed only from `youtube-nocookie.com`, `youtube.com` and `vimeo.com`.

### 4.3 Section, tag, author and search pages

Section fronts paginate thirteen stories per page with a link to the section feed; pages after the first are `noindex` (`src/app/[locale]/[category]/page.tsx`). Tag pages (`tags/[slug]`) and author pages (`authors/[slug]`) list stories and emit structured data. Search (`search/page.tsx`) uses the `search_articles` RPC against Supabase (full-text plus trigram similarity) and a weighted substring match in seed mode; results are not indexed.

### 4.4 Companies directory

`/companies` presents "Companies, products and projects" with the introduction "A directory of the companies, software products and projects connected to this publication. Each profile states its relationship to our publisher." (`src/messages/en.json`). A profile (`companies/[slug]/page.tsx`) shows kind and status as a kicker (for example "Product · In development"), an affiliated or partner note, the parent entity, the overview, dated updates, verified achievements (only achievements marked `is_verified` are shown; otherwise an empty state), a gallery, facts, official channels, child entities, a "Customer voices" section with an empty state, and related articles. Eleven profiles ship in `content/companies/*.yaml`; each carries `review_notes` recording what remains unverified (section 14).

### 4.5 Reviews, testimonials and letters

The reviews page states: "Everything on this page was submitted by a real person who agreed to publication, and was verified by our editors. We never write or commission reviews." (`src/messages/en.json`). The public form at `/reviews/submit` accepts six kinds (customer review, testimonial, letter of appreciation, partner recommendation, product feedback, letter to the editor; `src/app/api/reviews/route.ts`), requires a consent checkbox, and posts to `/api/reviews`, which stores the entry as `pending` with `source: web_form` and emails the editorial address. Submissions are rate-limited to three per hour per hashed IP and screened by a honeypot field, a minimum fill time and a link count (`src/lib/server/request.ts`). Moderation is in `/admin/reviews` (`src/app/admin/reviews/page.tsx`), where an editor sets the status (only rows with status `published` are visible to readers under row-level security), records a verification note and may add a review manually with consent on file. At launch there are no reviews (`content/reviews/` is empty) and the pages show their empty states; this is deliberate (`docs/OUTSTANDING.md` item B6).

### 4.6 Submissions

`/submit` accepts story pitches, press releases and letters to the editor; the API (`src/app/api/submissions/route.ts`) accepts six kinds in all (story pitch, press release, letter, correction request, partnership, contact), the last two from the contact page, applies a limit of five per hour, and routes email to the editorial or partnerships address depending on kind. Submissions are reviewed in `/admin/submissions`. Without a database the handler appends to `.data/inbox.jsonl` (`src/lib/server/inbox.ts`) so that preview deployments do not lose messages.

### 4.7 Newsletter

"The Briefing" uses double opt-in. `POST /api/newsletter/subscribe` validates the address with Zod, drops spam silently with a bland success response, enforces an in-memory and a database rate limit of ten per hour, upserts a `pending` subscriber with a random 24-byte confirmation token, and sends a bilingual confirmation email (`src/lib/email/send.ts`). `GET /api/newsletter/confirm?token=` sets the status to `confirmed`; `/api/newsletter/unsubscribe` honours both the link and the RFC 8058 `List-Unsubscribe-Post` one-click header that every issue carries (`src/lib/newsletter/deliver.ts`). Issues are composed in `/admin/newsletters` from selected stories (`composeIssue` in `src/lib/admin/newsletter-actions.ts`), rendered with UTM parameters `utm_source=newsletter&utm_medium=email` and a "From the group" label on owned stories (`src/lib/newsletter/render.ts`), tested by an editor, and sent by an admin either immediately or by schedule through `/api/cron/digest`. Deliveries are recorded per subscriber in `newsletter_deliveries` so that a retried send does not duplicate. Without `RESEND_API_KEY` every email is logged rather than sent. Three draft issues ship in `content/newsletters/`; sent issues appear in the public archive at `/newsletter`.

### 4.8 Social embeds and distribution

Editors curate posts from the group's channels in `/admin/social`; each `social_posts` row stores sanitised embed HTML or falls back to a plain card (`src/components/social-embed.tsx`). Four appear in the homepage social band. The content security policy in `next.config.ts` allows frames from YouTube (nocookie preferred), Vimeo, LinkedIn, X, Instagram and Facebook. Automated cross-posting is not implemented; the environment variables for LinkedIn, X, Meta and YouTube in `.env.example` are reserved for a later phase (`docs/OUTSTANDING.md`, section D). The AI assistant's `social_posts` task produces draft copy for manual posting.

### 4.9 Reader-facing privacy

There are no cookies for readers. Page views are recorded by a beacon that fires 1.5 seconds after load, respects Do Not Track and Global Privacy Control, and sends only the path, a referrer host and a device class; the server computes a visitor hash from IP, user agent, the day and a server secret so that a visitor cannot be tracked across days (`src/lib/server/request.ts`, `src/app/api/views/route.ts`). Google Analytics 4 loads only after explicit consent in a bilingual dialog, with Consent Mode defaults denied for advertising and `anonymize_ip` on (`src/components/layout/analytics.tsx`); consent is stored in `localStorage` under `wt-consent`. The privacy page (`content/pages/privacy.md`) describes this and references Qatar's PDPPL (Law No. 13 of 2016) and the GDPR; it is marked as a draft for legal review.

### 4.10 Accessibility and performance

The design uses system-level focus outlines in the accent colour, balanced headline wrapping, reduced-motion support and print styles (`src/styles/globals.css`). Images are served as AVIF or WebP through `next/image` with SVG covers served directly (`src/components/cover-image.tsx`). Fonts are self-hosted so that no third-party request is made before consent. `docs/TESTING.md` records a production build of 42 pages; Lighthouse scores have not been recorded and should be measured on the deployed site.

---

## 5. Design system

### 5.1 Principles

The design system follows the principles set out in section 6 of `docs/study/01-reference-and-competitor-analysis.md` (one serif and one sans, paper tint, hairline rules, a twelve-column grid at 1200–1280px, a fixed type scale, a defined article anatomy) and is implemented entirely as Tailwind CSS v4 design tokens in `src/styles/globals.css`. The file's own header states the intent: "A newspaper-inspired system: ink on paper, one maroon accent, hairline rules instead of cards, a serif for editorial voice and a grotesque for wayfinding. Arabic swaps the families and enlarges the text slightly."

The "hairlines not cards" rule (decision #8 in `docs/DECISIONS.md`) means that on the public site content is separated by one-pixel rules (`rule-top`, `rule-bottom`, `rule-strong`, `hairline-x` utilities) and by whitespace, never by boxes with backgrounds, borders on all sides, shadows or rounded corners. Cards survive only in the admin, where they help to separate dense controls. The rule produces a page that reads as a single edited surface rather than a feed of widgets, and it is the single most recognisable trait of direction A.

### 5.2 Tokens

**Colour.** Fourteen colour tokens (section 2.2, direction A table). The maroon #8a1538 is the only saturated colour on a public page; it is used for hover states on headlines, the drop cap, the block-quote border, the disclosure box border, the reading-progress bar, the selection highlight (as the soft variant), and the bar under the wordmark. Navy #1f4e79 is reserved for data (charts and tables) so that a figure is never confused with a link.

**Typography.** The type scale is declared as named sizes with paired line heights:

| Token | Size | Line height | Use |
|---|---|---|---|
| kicker | 0.75rem | 1.2, letter-spacing 0.08em | Section labels above headlines, uppercase |
| meta | 0.8125rem | 1.4 | Bylines, dates, captions |
| body | 1.0625rem | 1.6 | Article text (1.1875rem / 1.9 in Arabic) |
| dek | 1.25rem | 1.45 | Standfirsts |
| card | 1.375rem | 1.2 | Headlines in lists |
| lead | 2rem | 1.1 | Secondary headlines |
| headline | 2.75rem | 1.05 | Article headline |
| display | 3.75rem | 1 | Lead story headline |

Inside the body, `h2` is set in the sans at 1.375rem and `h3` at 1.125rem, so that subheadings read as wayfinding rather than as rival headlines. The first paragraph of an English article receives a maroon drop cap; the drop cap is disabled in Arabic, where it has no typographic tradition. Block quotes are 1.375rem italic with a maroon left (inline-start) border. Tables use the sans with an uppercase header row and hairline row separators. Code blocks are ink on paper reversed.

**Layout.** `--container-site` 80rem (1280px) with responsive inline padding; `--container-measure` 42rem (about 680px) for the article body; a custom `xs` breakpoint at 30rem for small phones.

### 5.3 Arabic font strategy and RTL

The Arabic edition uses two Noto families chosen to match the Latin pair in weight and role rather than a single default Arabic font: Noto Naskh Arabic Variable in the serif role (body, headlines) and Noto Kufi Arabic Variable in the sans role (navigation, kickers, subheadings, the wordmark). Both are self-hosted from `@fontsource-variable` packages so that no request leaves the site for a font. When `<html dir="rtl">` is set by the locale layout, the stylesheet swaps `font-family` on the root, on `.font-serif` and on `.prose`, enlarges the body text by about twelve per cent, resets kicker letter-spacing to zero (Arabic should not be letter-spaced) and removes the drop cap. The reading-progress bar changes its transform origin so that it grows from the right.

Direction is handled with CSS logical properties throughout: `margin-inline`, `padding-inline-start`, `border-inline-start`, `inset-inline`, `text-align: start`, `float: inline-start`. No component carries left/right overrides for Arabic, which is the approach recommended by the W3C material cited in section 4.4 of the reference study. The `dirFor()` helper in `src/i18n/routing.ts` supplies the attribute. Dates are formatted by `Intl` in the Doha time zone with the locale's numerals.

Known limitation: when `docs/TESTING.md` was written no Arabic article existed, so RTL article typography had been verified only on the Arabic homepage and static pages. Since then, Arabic drafts of the four priority stories (`content/articles/*.ar.md`, each with `translation_of` and `status: draft`) and Arabic bodies for the eight policy pages (`content/pages/*.ar.md`) have been added to the content tree and pass the build. They have not been reviewed by a native editor and the Arabic article page has not been screenshot-tested; both should happen before the Arabic edition is promoted (`docs/OUTSTANDING.md` item B10).

### 5.4 Components

The public component library lives in `src/components/` and is small by design:

| Component | File | Notes |
|---|---|---|
| Site header | `layout/site-header.tsx` | Date, edition line, language switch, subscribe link, wordmark, tagline, section navigation between two ink rules |
| Wordmark | `layout/wordmark.tsx` | Text wordmark (Newsreader semibold, optical size 72; Noto Kufi Arabic bold for Arabic) with maroon bar |
| Site footer | `layout/site-footer.tsx` | Three menus, ownership line, "Reported from Doha and Beirut." |
| Analytics and consent | `layout/analytics.tsx` | Consent dialog in both languages; GA4 only after grant |
| Cover image | `cover-image.tsx` | SVG covers as `<img>`; raster via `next/image` at quality 82 |
| Disclosure box | `disclosure-box.tsx` | Maroon border, settings text, link to the ownership page |
| Share bar | `share-bar.tsx` | LinkedIn, X, Facebook, WhatsApp, copy link |
| Social embed | `social-embed.tsx` | Sanitised embed or plain card |
| View beacon | `view-beacon.tsx` | Cookie-free page view |
| Newsletter form | `forms/newsletter-form.tsx` | Honeypot field, status messages |
| Submission form | `forms/submission-form.tsx` | Start time, honeypot, consent checkbox |

Article-list layouts on the homepage and section pages are composed inline in the page files from the same primitives (kicker, headline link, dek, meta), which keeps the number of abstractions low for a two-person team.

### 5.5 Typographic covers

Every story needs an image for the homepage, the section pages, social sharing and Google Discover. Rather than use stock or generated photography, the build script `scripts/build-seed.ts` generates a typographic cover for any article whose front matter does not name a cover. `typographicCover()` draws a 1600×1067 SVG: paper background; five to eight hairlines whose positions derive from an MD5 hash of the slug, so that each story's cover is different and reproducible; a 14-pixel maroon bar; the kicker in uppercase 30px; the title wrapped over at most four lines at 84–110px in Newsreader (or Noto Naskh Arabic for Arabic slugs); the section name and the site name in the footer. The result is written to `public/images/covers/{locale}-{slug}.svg`, credited to the site name with the licence "Publication artwork". Twenty of the thirty launch drafts use such covers.

The same visual logic is reused at request time by the Open Graph image route (`src/app/[locale]/[category]/[slug]/opengraph-image.tsx`, 1200×630, paper background, maroon bar, kicker, title at 54 or 66px depending on length, authors, site name, right-to-left direction for Arabic), and by `scripts/make-og.mjs` for the default share image `public/images/brand/og-default.png` ("TECHNOLOGY · BUSINESS · INNOVATION" / "Reported from Doha for the world").

### 5.6 Image policy

The policy is recorded in `content/README.md`, `content/STYLE-GUIDE.md` and decision #9 of `docs/DECISIONS.md`, and enforced where it can be:

- Real screenshots of real software, captioned honestly. Where the data shown is fictional (Clinic Manager's "Avenir clinic" demo organisation), the caption says "demonstration data". The `Media` schema in `scripts/build-seed.ts` makes `alt` and `credit` mandatory.
- No stock photography. No AI-generated people, offices or cityscapes. (LA EDEL's own marketing uses AI-generated imagery, noted in `content/companies/la-edel.yaml`; the publication does not reuse it.)
- Typographic covers for everything else.
- Photographs of people only with permission, recorded in the media record's `license` and `source_url` fields.

### 5.7 Admin design

The CMS uses the same tokens but permits cards, white surfaces and the status colours (success, warning, danger). Its layout is a left navigation (`src/components/admin/nav.tsx`) and a content area; forms use native controls styled with Tailwind; the rich-text editor surface (`.editor-content`) shares the body typography at interface size. No component library is imported.

---

## 6. CMS specification

### 6.1 Purpose and principles

The CMS is a purpose-built admin inside the same Next.js application (`src/app/admin/`), reading and writing Supabase through the signed-in user's session so that Postgres row-level security is the authority on who may do what (decision #12 in `docs/DECISIONS.md`). There is no separate headless CMS service; the research notes (`docs/study/research-notes-seo-and-tech.md`, Part C) compared Payload, Sanity, Strapi, Ghost, WordPress and Astro and recommended the custom build because the editorial rules (disclosure, owned-share, bilingual translation groups, consent on reviews) are domain logic that a generic CMS would push into plug-ins.

### 6.2 Roles

Four roles are defined as the `user_role` enum in `supabase/migrations/0100_foundation.sql` and ranked by `role_rank()` (0200): contributor < writer < editor < admin. `src/lib/admin/session-shared.ts` mirrors the ranking as `atLeast()`, and `requireStaff(min)` in `src/lib/admin/session.ts` gates every server action and page. The first user to sign up becomes admin through the `handle_new_user` trigger; subsequent users default to contributor and are promoted in `/admin/users`.

| Role | Can | Cannot |
|---|---|---|
| Contributor | Create and edit own drafts; upload media; submit for review; use the AI panel; see the dashboard | Edit others' articles; publish, schedule, approve; set featured flags |
| Writer | Everything above; edit companies and tags; see analytics | Publish or schedule; approve; edit authors, categories, pages |
| Editor | Everything above; edit any article; request changes, approve, publish, schedule, unpublish, archive; set featured, pick, breaking; manage pages, homepage, newsletters (compose and test), authors, categories, reviews, submissions, subscribers, social, redirects, activity log | Send a newsletter; export subscribers; change settings; manage users; delete articles |
| Admin | Everything; send newsletters; export subscribers; settings and menus; users and roles; delete unpublished articles; change slugs after publication | Delete a published article (archive instead) |

The editorial standards document (`docs/editorial/editorial-workflow-and-standards.md`) adds two functional roles that map onto these: an Arabic editor (an editor who signs off translations) and a social lead (a writer or editor who runs distribution).

### 6.3 Article statuses and workflow

The `article_status` enum has seven values: `draft`, `in_review`, `changes_requested`, `approved`, `scheduled`, `published`, `archived`. Transitions are performed by `transitionArticle()` in `src/lib/admin/article-actions.ts` with eight actions. The server action sets the target status without checking the current one; which buttons are offered for a given status is decided by the editor component, and row-level security blocks the transitions a role may not make.

| Action | Resulting status | Side effects | Minimum role |
|---|---|---|---|
| submit | in_review | | contributor (own article) |
| request_changes | changes_requested | optional note written to `editorial_events` | editor |
| approve | approved | | editor |
| publish | published | sets `published_at` if empty, clears `scheduled_for` | editor |
| schedule | scheduled | requires a future time; sets `scheduled_for` and `published_at` to it | editor |
| unpublish | archived | | editor |
| archive | archived | | editor |
| restore | draft | | editor |

Every transition is logged with `logActivity()` and revalidates the site. Row-level security repeats the rule that writers and contributors cannot set `published` or `scheduled` (migration 1100), so the server action is not the only guard. Every status change is written to `editorial_events` by a database trigger (0600), and every content change creates an `article_revisions` snapshot; the editor's History panel lists both and allows an editor to restore a revision (`restoreRevision`).

Scheduled publication is executed by `publish_due_articles()` (0600, security definer), called every five minutes by Vercel cron at `/api/cron/publish` (`vercel.json`) and, where the `pg_cron` extension is available, every minute by migration 1400; the cron route then revalidates the site layout.

### 6.4 The article editor

`src/components/admin/article-editor.tsx` is the centre of the CMS. Its form holds: kicker, title, subtitle, excerpt; the Tiptap body (`rich-text-editor.tsx`: StarterKit with headings 2–4, Link, Image, YouTube in nocookie mode, Placeholder); cover selection from the media library with alt, credit and caption; classification (locale, kind, section, bylines, topics, companies, disclosure type and note); editorial flags (featured, editor's pick, breaking) visible to editors; key facts; sources; SEO (slug, SEO title, SEO description, canonical URL, noindex); translations; history; corrections.

The editor validates with the Zod `articleSchema` (title 3–200 characters, SEO title at most 70, SEO description at most 170, body at most 400,000 characters) and warns, without blocking, when the meta description exceeds 160 characters, when there is no cover, and when a non-opinion story cites no sources. Two warnings do block: an affiliated company is tagged while `disclosure` is `none`, and no byline is set. Saving uses Ctrl/Cmd+S; duplicate detection calls `/api/ai/duplicates` 800ms after the title stops changing and lists similar existing titles from the `similar_articles` RPC. The slug is locked once published unless the user is an admin. Scheduling is entered in Doha time. "Create translation" (`createTranslation`) copies the article into the other locale as a new draft with the slug suffixed by the locale and the same `translation_group_id`.

Article kinds (`article_kind` enum): news, feature, analysis, explainer, interview, opinion, company_news, customer_story, product_update, event. The kind drives the schema.org type (section 9) and some editorial rules (opinion pieces need not cite sources; company_news always lives in Company News).

### 6.5 Corrections

An editor adds a correction from the article page with `addCorrection()`; it is stored in `corrections` (0600), shown publicly in a corrections box on the article, sets `last_corrected_at`, and is emitted in the article's structured data as a `correction` property. The corrections policy page (`content/pages/corrections.md`) explains the public commitment; the standards document sets the rule that corrections are never silent.

### 6.6 Media library

`/admin/media` searches the `media` table and uploads through `POST /api/admin/media` (at most 25 MB; images, MP4 and PDF) to the public Supabase Storage bucket `media` under paths of the form `YYYY/MM/slug-uuid8.ext`. Each record carries alt text in both languages, caption, credit, licence, source URL and tags; alt and credit are required by the content pipeline. The bucket and its policies are created in migration 1300; a private `submissions` bucket (10 MB) exists for attachments from the public forms.

### 6.7 Companies

The `companies` table and its children (`company_links`, `company_updates`, `company_achievements`, `company_gallery`; migration 0500) are editable by writers through the generic record forms defined in `src/lib/admin/crud.ts`, which whitelists tables and coerces fields per table. The flag `is_affiliated` defaults to true so that a new company is disclosed by default; `is_featured` controls the homepage band; `is_public` hides a draft profile. Achievements are shown publicly only when `is_verified` is set, so an unverified award claim cannot appear by accident.

### 6.8 Homepage placements, pages, redirects and settings

- **Homepage** (`/admin/homepage`): one row per slot in `placements`, each pointing to exactly one of an article, a company or a social post (database check constraint, migration 0900); the homepage builder applies them over its defaults.
- **Pages** (`/admin/pages`): the eight policy pages, keyed by locale and slug, with HTML bodies.
- **Redirects** (`/admin/redirects`): source path, destination, status code (301, 302, 307 or 308) and a hit counter column. The catch-all route resolves them; the proxy does no database work.
- **Settings** (`/admin/settings`, admin only): the keys listed in `SETTING_KEYS` (`src/lib/admin/settings-actions.ts`), stored as `site.<key>` rows in `site_settings`, including the publishing entity's legal name, editorial addresses, newsletter name and cadence, owned-company disclosure text in both languages, GA4 measurement ID and the three menus as JSON. Settings are cached for 300 seconds with the tag `settings`.

### 6.9 Reviews, submissions, subscribers, social

- **Reviews & letters** (`/admin/reviews`): list by kind and status (`moderation_status`: pending, approved, rejected, published, archived); record a `verification_note`; mark `is_verified`; add an entry manually when consent is on file. The author's email is private and never rendered.
- **Submissions** (`/admin/submissions`): triage of pitches, press releases, letters, partnership and correction requests with status changes.
- **Subscribers** (`/admin/subscribers`): counts by status, search, and a CSV export restricted to admins and recorded in the activity log (`exportSubscribers`).
- **Social** (`/admin/social`): the publication's own channels (`social_accounts`, shown in the footer and in structured data as `sameAs`) and curated posts with embed HTML.

### 6.10 Analytics, users, activity log

- **Analytics** (`/admin/analytics`): 7-, 30- and 90-day views of first-party page views from `page_views` and `article_daily_stats`: top articles, referrer hosts, device mix and a daily bar chart drawn as SVG. GA4, if enabled, is a separate dashboard.
- **Users & roles** (`/admin/users`): list of profiles with role changes (admin).
- **Activity log** (`/admin/activity`): rows from `activity_logs` written by `logActivity()` for saves, transitions, sends, exports and AI calls.

### 6.11 The AI assistant

`src/lib/ai/assistant.ts` defines eleven tasks for the Anthropic API: headlines, summary, seo, outline, proofread, translate, caption, newsletter_blurb, social_posts, fact_check_questions and research_brief. A shared system prompt (`STYLE`) imposes British spelling, bans the marketing adjectives from the style guide, instructs the model never to invent facts and to mark anything it cannot confirm as `[verify: ...]`. The fast model (`AI_MODEL_FAST`, default `claude-haiku-5-5`) handles headlines, captions, SEO and newsletter blurbs; the default model (`AI_MODEL_DEFAULT`, `claude-sonnet-5-5`) handles the rest; translation is allowed 8,000 output tokens, other tasks 2,000; input is truncated at 60,000 characters.

The route `POST /api/ai` is staff-only, returns 503 when no key is configured, records `ai:<task>` in `activity_logs`, and returns a disclaimer with every response. In the editor the AI panel (`src/components/admin/ai-panel.tsx`) shows suggestions as text to copy; only the translate task has an "Insert as body" action, which asks for confirmation and marks the form dirty so that the translation must be saved deliberately. This is the human-review rule (decision #18): the assistant proposes, a person decides, and nothing it produces reaches the public site without an editor's save and a publish action. The editorial standards document adds that AI-drafted Arabic must be reviewed by a native editor and that no AI output may be presented as reporting.

### 6.12 What the CMS does not do

By decision (the "left out" list in `docs/DECISIONS.md`): no reader comments, no paywall, no drag-and-drop page builder, no in-CMS social posting, no multi-tenant support. Known limitation: the CMS has been exercised against the database layer and the build but not driven end to end in a browser against a live Supabase project, which requires the owner's accounts (`docs/TESTING.md`; `docs/OUTSTANDING.md` item A4).

---

## 7. Technical architecture and database schema

### 7.1 Stack

| Layer | Choice | Evidence |
|---|---|---|
| Framework | Next.js 16 App Router, React 19, TypeScript 5.9 | `package.json` (`next ^16.5.0`, `react ^19.3.1`, `typescript ^5.9.3`) |
| Styling | Tailwind CSS v4 with `@theme` tokens | `src/styles/globals.css` |
| i18n | next-intl 4 | `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/messages/{en,ar}.json` |
| Database, auth, storage | Supabase (Postgres 16, Auth, Storage) | `supabase/migrations/`, `src/lib/supabase/` |
| Email | Resend | `src/lib/email/send.ts` |
| AI | Anthropic SDK | `src/lib/ai/assistant.ts` |
| Rich text | Tiptap 3 | `src/components/admin/rich-text-editor.tsx` |
| Hosting | Vercel (functions, cron, image optimisation) | `vercel.json`, `docs/DEPLOYMENT.md` |
| Content pipeline | Markdown + YAML, Zod, `marked`, `sharp`, `@resvg/resvg-js` | `scripts/build-seed.ts`, `scripts/make-og.mjs`, `scripts/make-icons.mjs` |
| Tests | Vitest, Playwright | `tests/unit/`, `tests/e2e/` |

Node 20.19 or later and below 25 is required (`engines` in `package.json`).

### 7.2 Repository adapter

All public pages read content through the `ContentRepository` interface in `src/lib/content/repository.ts` (methods include `getSettings`, `getMenu`, `getHome`, `listArticles`, `getArticle`, `getTrending`, `search`, `listCategories`, `listCompanies`, `getCompany`, `listReviews`, `getPage`, `listSocialPosts`, `getRedirect`, `listAllPublished`, `listNewsletterIssues`). Two implementations exist:

- `SeedRepository` (`src/lib/content/seed-repository.ts`) reads `content/generated/content.json`, the bundle produced by `npm run content:build`. It needs no network and is used for local development, preview deployments, the Playwright suite and any environment without Supabase credentials. It implements related-story scoring (same category +2, shared tags) and a weighted substring search.
- `SupabaseRepository` (`src/lib/content/supabase-repository.ts`) reads the `published_articles` view, `placements`, `categories`, `companies`, `pages`, `redirects`, `newsletter_issues` and the RPCs `trending_articles` and `search_articles` with the anonymous client, so that row-level security governs what the public site can see even if a query were wrong.

`CONTENT_SOURCE=seed|supabase` selects the implementation (`contentSource()`); when Supabase variables are absent the code falls back to seed. The homepage and article pages therefore render identically from either source, which is what allows the design and the content to be reviewed on a preview URL before any database exists (decision #11).

### 7.3 Request flow

1. A request reaches `src/proxy.ts` (Next 16's replacement for middleware). Paths under `/admin` have their Supabase session cookie refreshed; `/api` passes through; everything else goes to next-intl, which resolves the locale from the path. The proxy performs no database I/O.
2. A page under `src/app/[locale]/` obtains the repository, fetches what it needs, and renders on the server. The homepage is cached for 300 seconds (`revalidate = 300`), the companies directory and sitemap for 3,600 seconds, article pages per the framework's defaults. Settings are wrapped in `unstable_cache` with a five-minute lifetime and the tag `settings`.
3. Publishing (manual or by cron) calls `revalidatePath('/', 'layout')` so that the whole site re-renders on the next request.
4. The client mounts only small interactive islands: the consent dialog, the view beacon, the share bar, the forms, the language switch.

Security headers are set in `next.config.ts`: a content security policy (scripts from self, Google Tag Manager, X and Instagram embed platforms; images from any HTTPS origin; connections to the Supabase project and Google Analytics; frames from the allowed video and social hosts; `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`, HSTS for two years with preload, `X-Frame-Options: DENY`, `noindex` and `no-store` for `/admin/*`, and immutable caching for `/images/*`.

### 7.4 Environment variables

From `.env.example`:

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_DEFAULT_LOCALE` | public | Canonical origin and name |
| `CONTENT_SOURCE` | server | `seed` or `supabase` |
| `SEED_HONOUR_DATES` | server | In seed mode, whether future-dated stories are hidden |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | public | Supabase project and publishable (anon) key |
| `SUPABASE_SERVICE_ROLE_KEY` | server only | Used by `createServiceClient` for cron, view recording, newsletter confirmation and uploads; never imported by a component |
| `DATABASE_URL` | scripts | For `npm run db:check` and type generation |
| `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_REPLY_TO` | server | Transactional and newsletter email |
| `ANTHROPIC_API_KEY`, `AI_MODEL_DEFAULT`, `AI_MODEL_FAST` | server | Assistant |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GSC_VERIFICATION` | public | Optional analytics and Search Console verification |
| `CRON_SECRET` | server | Bearer token for cron routes; also salts the visitor hash |
| `PREVIEW_SECRET`, `NEWSLETTER_SIGNING_SECRET` | server | Declared and listed in `docs/DEPLOYMENT.md` but not referenced by code in `src/` at the time of writing: preview is gated by the staff session and newsletter tokens are stored in the database. They can be left unset or removed. |
| `LINKEDIN_ACCESS_TOKEN`, `LINKEDIN_ORGANIZATION_URN`, `X_API_BEARER_TOKEN`, `META_PAGE_ACCESS_TOKEN`, `YOUTUBE_API_KEY` | server | Reserved for future cross-posting; unused |

### 7.5 Database schema

The schema is fourteen SQL migrations in `supabase/migrations/` (1,219 lines) producing 34 tables, which `scripts/db-check.sh` replays on a scratch Postgres and counts. The files are named `20261206000100_foundation.sql` through `20261206001400_scheduling.sql`; this study refers to them by their four-digit sequence (0100 foundation, 0200 identity, 0300 media, 0400 taxonomy, 0500 companies, 0600 articles, 0700 community, 0800 newsletter, 0900 site, 1000 analytics and audit, 1100 RLS, 1200 views and search, 1300 storage, 1400 scheduling). Extensions: `pgcrypto`, `pg_trgm`, `unaccent`; `pg_cron` where available.

**Identity and people**

| Table | Purpose |
|---|---|
| `profiles` | One row per auth user: display name, role (`user_role`), avatar; created by the `handle_new_user` trigger, first user admin |
| `authors` | Public bylines: name and Arabic name, slug, bio, links JSON, optional `profile_id`, `is_staff`, `is_public` |

**Media and taxonomy**

| Table | Purpose |
|---|---|
| `media` | Kind, bucket, path, URL, MIME type, width, height, size, alt and caption (EN/AR), credit and credit URL, licence, source URL, dominant colour, tags, uploader; unique on (bucket, path) |
| `categories` | Sections with parent, EN/AR names and descriptions, `show_in_nav`, `show_on_home`, SEO fields, sort order |
| `tags` | Topics with EN/AR names |

**Companies**

| Table | Purpose |
|---|---|
| `companies` | Slug, name EN/AR, kind (holding, subsidiary, product, project, partner), status (active, in_development, demo, retired), parent, tagline EN/AR, overview HTML EN/AR, industry, specialisation, headquarters, founded year, website, logo and cover media, `is_affiliated` (default true), `is_featured`, `is_public`, SEO fields |
| `company_links` | Official channels and websites |
| `company_updates` | Dated updates shown on the profile |
| `company_achievements` | Claims with `is_verified`; only verified ones are shown |
| `company_gallery` | Media attached to a profile |

**Articles**

| Table | Purpose |
|---|---|
| `articles` | The story: locale, `translation_group_id`, slug (unique per locale), kicker, title, subtitle, excerpt, body as JSON, HTML and text, cover, category, kind, status, disclosure and note, featured/pick/breaking flags, reading minutes and word count (derived by trigger), sources and key facts JSON, SEO fields, canonical, OG image, noindex, `scheduled_for`, `published_at`, `last_corrected_at`, `view_count`, a generated `search_vector` weighted title A, subtitle and excerpt B, body C |
| `article_authors`, `article_tags`, `article_companies`, `article_related` | Join tables with ordering |
| `article_revisions` | Snapshot per content change (trigger) |
| `editorial_events` | Status-change log (trigger) |
| `corrections` | Public corrections with date and text |

Check constraints require a `published_at` for published rows and a `scheduled_for` for scheduled rows. Indexes include a GIN on the search vector and a trigram index on titles.

**Reader input**

| Table | Purpose |
|---|---|
| `reviews` | Kind (nine values), locale, optional company and linked article, headline, body, rating 1–5, author name, title, organisation and private email, optional author photo, external URL and outlet for media coverage, `consent_to_publish`, `is_verified`, `verification_note`, status (pending by default), source (web_form, editorial, import), moderation fields, `is_featured` |
| `submissions` | Kind (eight values), name, email, organisation, phone, subject, message, optional linked article, attachments JSON, status (new, in_progress, closed, spam), assignee, internal note |
| `form_rate_limits` | Per-IP-hash, per-form hourly counters used by `check_rate_limit()` |

**Newsletter**

| Table | Purpose |
|---|---|
| `newsletter_subscribers` | Email, locale, status (pending, confirmed, unsubscribed, bounced, complained), confirm token, timestamps, source |
| `newsletter_issues` | Subject, preheader, HTML, selected articles, status, scheduled and sent times, web version flag |
| `newsletter_deliveries` | One row per (issue, subscriber) for idempotent sending |

**Site configuration**

| Table | Purpose |
|---|---|
| `site_settings` | Key/value JSON (`site.*`) |
| `menus` | Named menus with items JSON |
| `social_accounts` | The publication's channels |
| `social_posts` | Curated embeds |
| `placements` | Homepage slots, exactly one target each |
| `redirects` | Legacy paths with status code and hit count |
| `pages` | Policy and static pages by locale and slug |

**Analytics and audit**

| Table | Purpose |
|---|---|
| `page_views` | Path, article, locale, visitor hash, referrer host, device, country; 90-day retention via `purge_old_page_views()` |
| `article_daily_stats` | Aggregated views per article per day |
| `activity_logs` | Who did what, when, with JSON details |

**Functions and RPCs**

| Function | Purpose |
|---|---|
| `set_updated_at()`, `slugify()`, `estimate_reading_minutes()`, `word_count()` | Utilities; `slugify` preserves Arabic letters; reading time at 220 words a minute |
| `current_role_name()`, `role_rank()`, `has_role()`, `is_staff()` | Role helpers used by RLS |
| `can_edit_article()` | Writers and contributors may edit their own non-published articles |
| `publish_due_articles()` | Security definer; moves scheduled rows whose time has come to published |
| `record_page_view(...)` | Security definer; inserts a view and increments daily stats; called with the service client |
| `trending_articles(p_locale, p_days, p_limit)` | Most viewed in a window, published only |
| `purge_old_page_views()` | Deletes views older than 90 days |
| `check_rate_limit(p_ip_hash, p_form, p_limit)` | Hourly window counter |
| `search_articles(p_query, p_locale, p_limit)` | Full-text search with trigram fallback |
| `similar_articles(p_title, p_exclude, p_limit)` | Trigram similarity above 0.3 for duplicate detection; authenticated users only |

The view `published_articles` (migration 1200, `security_invoker`) joins an article with its authors, tags and companies so that the public repository needs one query per page.

### 7.6 Row-level security

Migration 1100 enables RLS on all 34 tables. In summary: anonymous users can read published articles, public authors, public companies and their verified achievements, categories, tags, reviews with status `published`, sent newsletter issues, pages, menus, settings, placements and social posts; staff can read everything; writers and contributors can insert and update their own articles but cannot set `published` or `scheduled`; editors can update any article and any editorial table; admins can do anything. Anonymous users may insert into `reviews` (only with status pending, source web_form and consent true), `submissions` (status new) and `newsletter_subscribers` (status pending). `form_rate_limits` has no direct access; only the function touches it. Execution of `publish_due_articles` and `purge_old_page_views` is revoked from anonymous and authenticated roles so that only the service role or the scheduler can run them.

The research notes (Part B5) recommend moving the role into the JWT through a custom access token hook as the project grows; the current design reads the role from `profiles` through security-definer helpers, which is simpler and adequate at launch.

### 7.7 Storage

Migration 1300 creates two buckets: `media` (public read; 25 MB limit; images, MP4, PDF) with insert, update and delete restricted to staff by role, and `submissions` (private; 10 MB) for attachments from the public forms, readable by editors.

### 7.8 Entity-relationship description

A `profile` may own one `author`; an `article` has many `authors`, `tags` and `companies` through join tables and belongs to one `category`; articles in different locales share a `translation_group_id`; an article has many `revisions`, `editorial_events` and `corrections`; a `company` may have a parent `company` and many `links`, `updates`, `achievements`, `gallery` items and `reviews`; `placements` point to one of article, company or social post; `newsletter_issues` have many `deliveries`, each to one `subscriber`; `page_views` roll up into `article_daily_stats`.

```mermaid
erDiagram
    profiles ||--o| authors : "may be"
    authors ||--o{ article_authors : ""
    articles ||--o{ article_authors : ""
    articles ||--o{ article_tags : ""
    tags ||--o{ article_tags : ""
    articles ||--o{ article_companies : ""
    companies ||--o{ article_companies : ""
    articles ||--o{ article_related : ""
    categories ||--o{ articles : "section"
    categories ||--o{ categories : "parent"
    media ||--o{ articles : "cover / og"
    articles ||--o{ article_revisions : ""
    articles ||--o{ editorial_events : ""
    articles ||--o{ corrections : ""
    companies ||--o{ companies : "parent"
    companies ||--o{ company_links : ""
    companies ||--o{ company_updates : ""
    companies ||--o{ company_achievements : ""
    companies ||--o{ company_gallery : ""
    media ||--o{ company_gallery : ""
    companies ||--o{ reviews : "about"
    articles ||--o{ placements : ""
    companies ||--o{ placements : ""
    social_posts ||--o{ placements : ""
    social_accounts ||--o{ social_posts : ""
    newsletter_issues ||--o{ newsletter_deliveries : ""
    newsletter_subscribers ||--o{ newsletter_deliveries : ""
    articles ||--o{ page_views : ""
    articles ||--o{ article_daily_stats : ""
    profiles ||--o{ activity_logs : "actor"
    submissions
    form_rate_limits
    site_settings
    menus
    redirects
    pages
```

### 7.9 Content pipeline

`npm run content:build` runs `scripts/build-seed.ts`, which reads `content/*.yaml` and `content/**/*.md`, validates with Zod and a set of editorial rules (slug must match filename; category, author and company references must exist; an affiliated company requires a disclosure; non-opinion stories need sources; Arabic stories need `translation_of`; bodies must be at least 250 words; slugs must be unique; reviews need consent), generates typographic covers, and writes `content/generated/content.json` for seed mode and `supabase/seed.sql` for the database. Seeded articles are inserted as drafts unless `--publish` is passed, so that a production database never receives unpublished material as published by accident. At the time `docs/TESTING.md` was written the bundle contained 30 articles, 11 companies, 8 pages, 2 authors, 81 tags, 0 reviews and 3 newsletter issues; with the Arabic drafts added on 6 December it holds 34 articles (4 Arabic) and 16 pages (8 Arabic).

---

## 8. Editorial strategy

### 8.1 Standards

`docs/editorial/editorial-workflow-and-standards.md` is the publication's operating manual. It defines the roles (section 6.2), the status gates (with written reasons on every "changes requested" and a rule that an archived article keeps a dated notice rather than disappearing silently), and eight rules for owned-company coverage (its section 3): disclosure at the top of the story and repeated in the body; announcements, product updates and customer stories about group products confined to Company News, which is hidden from the homepage; owned pieces never featured, never in the lead slots, filtered out of "Most read", and editor's picks only with a recorded reason; companies are reported on, not approving, so they do not see a story before publication and cannot veto it; no promotional copy, with every owned piece stating what the product does not do and its stage, and citing at least one external source; separation of people, so that a writer employed by a group company writes only labelled opinion and the editor takes no instructions on coverage from group management; at most 40 per cent of a month's originals involving a group company, with the share published in the monthly review; and competitors of group products covered by the same rules, with a second read before publication. It sets a corrections policy (visible, dated, never silent), an AI-use policy (assistance only, disclosed in the standards page, native review for Arabic), sourcing rules (primary documents and named people; no anonymous praise), guardrails for health and financial topics (no clinical or investment advice; named qualifications for quoted experts), rules for reviews (real people, consent, verification, no incentives), service levels for review turnaround and for correction requests, and a three-year retention period for editorial records.

`content/STYLE-GUIDE.md` fixes the voice: British spelling, plain sentences, no marketing adjectives (a banned list), numbers with sources, target lengths by kind (news 400–700 words; analysis and features 1,100–1,600; explainers 900–1,300; opinion 700–1,000; product updates 300–500), excerpts of 25–40 words, a subheading every 250–400 words, and the rule that company facts come only from `docs/study/02-company-and-product-inventory.md`.

### 8.2 The launch package

Twenty-four drafts exist in `content/articles/`, all bylined to the Editorial Desk and all with `status: draft`. The table lists them by planned date from the front matter; the 90-day calendar proposes a slightly different sequence (section 8.4) and the editor is to reconcile the two when real dates are set.

| # | Date | Slug (shortened) | Kind | Section | Disclosure |
|---|---|---|---|---|---|
| 1 | 8 Dec | introducing-washington-today | company_news | Company News | owned |
| 2 | 8 Dec | owned-media-can-be-honest | opinion | Opinion | owned |
| 3 | 9 Dec | how-ai-is-transforming-the-future-of-healthcare | analysis | AI | none (featured) |
| 4 | 9 Dec | how-digital-transformation-is-changing-smes | analysis | Digital Transformation | none (featured) |
| 5 | 10 Dec | next-generation-patient-portals | analysis | Healthcare Technology | owned (Clinic Manager) |
| 6 | 10 Dec | one-database-per-clinic | explainer | Technology | owned (Clinic Manager) |
| 7 | 10 Dec | what-it-takes-to-build-a-technology-startup-in-qatar | feature | Startups | none (pick) |
| 8 | 15 Dec | why-healthcare-providers-are-moving-to-intelligent-medical-records | analysis | Healthcare Technology | none |
| 9 | 16 Dec | inside-the-development-of-a-modern-healthcare-management-platform | feature | Healthcare Technology | owned (Clinic Manager) |
| 10 | 17 Dec | row-level-security-explained | explainer | Technology | none (pick) |
| 11 | 17 Dec | the-road-to-web-summit | feature | Startups | none |
| 12 | 22 Dec | what-qatars-consumer-protection-law-means | explainer | Middle East & GCC | owned (Clinic Manager) |
| 13 | 23 Dec | from-low-code-prototype-to-production-software | feature | Technology | owned (PETIC Holding, Al Khalejia, Clinic Manager) |
| 14 | 24 Dec | nothing-deleted-silently | explainer | Healthcare Technology | owned |
| 15 | 24 Dec | the-case-for-bilingual-software-in-the-gulf | analysis | Innovation | owned (LA EDEL, Clinic Manager) |
| 16 | 29 Dec | the-collaborative-care-model | explainer | Healthcare Technology | owned (Clinic Manager) |
| 17 | 30 Dec | pricing-clinic-software-in-the-gulf | analysis | Business | owned (Clinic Manager) |
| 18 | 30 Dec | whatsapp-is-becoming-clinic-infrastructure | analysis | Technology | owned (Clinic Manager) |
| 19 | 31 Dec | qatar-digital-agenda-2030 | explainer | Middle East & GCC | none |
| 20 | 31 Dec | twelve-questions-clinic-owners-should-ask | explainer (buying guide) | Healthcare Technology | none (pick) |
| 21 | 5 Jan | clinic-manager-sets-out-a-five-phase-commercial-roadmap | company_news | Company News | owned |
| 22 | 6 Jan | a-corporate-website-is-infrastructure | feature | Digital Transformation | owned (PETIC Holding) |
| 23 | 13 Jan | why-gulf-trading-groups-are-building-in-east-africa | analysis | Middle East & GCC | owned (PETIC International) |
| 24 | 14 Jan | what-google-means-by-experience-expertise-and-trust | explainer | Technology | none |

Counting by month from the front-matter dates: December 2026 has 20 stories of which 12 are owned-company stories (60 per cent); January 2027 has 4 of which 3 are owned. The December figure exceeds the 40 per cent cap. `docs/DECISIONS.md` decision #3 records this as a documented launch exception: the publication's first month necessarily introduces the publisher and the products it knows best, every owned story carries its disclosure and sits outside "Most read", and the cap applies in full from January 2027 onward, which requires the January schedule to add independent stories (the 90-day calendar's evergreen slots E1–E5 are the planned means). `tests/unit/seed.test.ts` prints the owned share per month on every run and fails only if a month is entirely owned, so the number stays visible to the team.

Each draft carries `review_notes` in its front matter listing the facts an editor must confirm before publication. The recurring items are gathered in `docs/OUTSTANDING.md` section C (Qatar's consumer protection law article numbers; the PDPPL health-data authority; Digital Agenda 2030 programme counts; SME share figures; benchmark prices; dated engineering counts; external URLs to be reopened; on-the-record quotes to request).

Two authors exist (`content/authors/`): the Editorial Desk (staff, used on every draft) and Mariam Freijeh (publisher's representative, PETIC Holding; title and bio pending approval; not marked staff). The standards require the two opinion pieces and the launch editorial to carry a named person's byline, which is owner input A2.

### 8.3 Templates and the owned-content plan

`content/templates/` supplies four forms: a case study (kind `customer_story`, with a mandatory "What did not work" section), a customer interview (with a consent checklist), a letter-of-appreciation request (the permission pack that must be signed before any testimonial is published) and a product announcement (always in Company News). `content/EDITORIAL-PLAN.md` is the commissioning table used to produce the drafts, assigning each to one of three writing agents (A, B, C) and fixing which were to be featured (the two independent analyses on healthcare AI and SME digital transformation) and which were editor's picks.

### 8.4 The 90-day calendar

`docs/editorial/90-day-publishing-calendar.md` runs from 7 December 2026 to 7 March 2027. Fixed dates it plans around: GITEX Global (7–11 December), Qatar National Day (18 December), WHX Dubai (25–28 January), Web Summit Qatar (31 January–3 February 2027), the start of Ramadan (about 8 February) and National Sport Day (9 February). It proposes a soft launch on Tuesday 8 December 2026 with the launch editorial and the two featured analyses, a week-by-week sequence for the twenty-four drafts, and from January a steady cadence of three original stories a week plus short news briefs. Publishing days are Tuesday, Wednesday and Thursday at 08:00 Doha time in the launch phase, then Sunday to Thursday; the work week is Sunday to Thursday. It names five evergreen slots (E1–E5) to be filled with independent stories as the owned share is brought under the cap, sets the KPIs quoted in section 1.5, and fixes a weekly planning meeting on Sunday at which dates are reconciled. It includes a reconciliation note acknowledging that the front-matter dates in the drafts and the calendar differ and that the editor should align them when the launch date is confirmed (`docs/OUTSTANDING.md` item B11).

### 8.5 Newsletters

Three issues of The Briefing are drafted in `content/newsletters/` for 9, 16 and 23 December 2026, each listing the stories of its week. The cadence in settings is Tuesday and Thursday; the calendar specifies that from 5 January 2027 Tuesday carries The Briefing in English and Thursday carries الموجز, the Arabic edition, which presumes Arabic summaries are available by then. Owned stories in an issue carry the "From the group" label.

### 8.6 Arabic

The chrome, menus, policy page titles and the newsletter template are bilingual. The priority queue in `docs/OUTSTANDING.md` item B10 was: the launch editorial, the twelve-questions buying guide, the bilingual-software analysis and the Digital Agenda explainer, then the bodies of the eight policy pages. Arabic drafts of exactly those four stories (`content/articles/introducing-washington-today.ar.md`, `twelve-questions-clinic-owners-should-ask-before-buying-software.ar.md`, `the-case-for-bilingual-software-in-the-gulf.ar.md`, `qatar-digital-agenda-2030-where-smes-stand.ar.md`) and Arabic versions of the eight policy pages (`content/pages/*.ar.md`) now exist as drafts linked to their English originals by `translation_of`. None has been reviewed by a native Arabic editor, which the standards require before publication; that review, not the drafting, is the open item. Further translations are produced in the CMS with the assistant's translate task and reviewed the same way.

---

## 9. SEO and distribution

### 9.1 Research base

Part A of `docs/study/research-notes-seo-and-tech.md` (A1–A10) covers Google News and Publisher Center eligibility, the news sitemap specification, structured data for news organisations and articles, `hreflang` for bilingual sites, Core Web Vitals, Discover, IndexNow and Bing, the treatment of sponsored and affiliated content, feeds, and E-E-A-T signals for a new domain. The implementation follows those notes point by point.

### 9.2 What is implemented

**Metadata.** `src/lib/seo/metadata.ts` builds every page's title, description, canonical URL, Open Graph (locale `en_GB` or `ar_QA`) and Twitter card, `robots` with `max-image-preview: large`, an RSS alternate link, and `hreflang` alternates for `en`, `ar` and `x-default` (pointing to English). On article pages the Arabic alternate is emitted only when the translation exists, and opinion pieces carry `article:opinion`.

**Structured data.** `src/lib/seo/jsonld.ts` emits a graph on every page: `NewsMediaOrganization` with `publishingPrinciples`, `correctionsPolicy`, `ownershipFundingInfo`, `masthead`, `ethicsPolicy` and `actionableFeedbackPolicy` URLs pointing to the policy pages, plus `sameAs` from the social accounts; `WebSite` with a `SearchAction`; on articles `NewsArticle` (news, company_news, product_update, event), `OpinionNewsArticle` (opinion) or `Article` (others) with a headline of at most 110 characters, the cover and the generated Open Graph image, `Person` or `Organization` authors, `citation` from the sources list, `correction` entries, and `sponsor` and `creditText` when the disclosure requires; `BreadcrumbList`; `ProfilePage` and `Person` for authors; `ItemList` for sections; `SoftwareApplication` or `Organization` for company profiles.

**Sitemaps and feeds.** `src/app/sitemap.ts` lists static routes, categories, companies, authors, tags, pages and articles in both locales with alternates, revalidated hourly. `src/app/news-sitemap.xml/route.ts` lists stories from the last 48 hours (at most 1,000), excludes sponsored stories, and names the publication per locale, as Google News requires. `src/app/feed.xml/route.ts` produces RSS 2.0 or Atom with `?lang` and `?section` filters; `/feeds` explains them to readers.

**Robots.** `src/app/robots.ts` disallows `/admin`, `/api`, `/search`, paginated URLs (`/*?page=`) and `/reviews/submit`; it names the sitemaps; and it disallows `Google-Extended`, so that the publication's text is not used to train Google's models while remaining fully indexable for Search and News.

**Images.** Every story has a 1200×630 share image generated on demand; the default image in `public/images/brand/og-default.png` covers other pages.

**Performance.** Self-hosted fonts, AVIF/WebP, no third-party scripts before consent, server rendering with time-based revalidation.

### 9.3 Steps after deployment

`docs/DEPLOYMENT.md` lists the sequence: verify the domain in Google Search Console (`NEXT_PUBLIC_GSC_VERIFICATION`), submit `/sitemap.xml` and `/news-sitemap.xml`, create the publication in Google Publisher Center with both language editions and the policy page URLs, submit to Bing Webmaster Tools, and verify the sending domain for email (SPF, DKIM, DMARC) before enabling the newsletter. Research note A9 recommends IndexNow pings on publish as a later addition; it is not implemented.

### 9.4 Distribution

`docs/editorial/social-media-distribution-strategy.md` sets LinkedIn as the primary channel (the readership is professional and the group's existing presence is there), with Instagram, Facebook and X as secondary, YouTube for any video, and a WhatsApp Channel and Telegram for the regional habit of receiving news in messaging apps. It fixes UTM conventions (`utm_source` per platform, `utm_medium=social`, `utm_campaign` of the form `<yyyy-mm>-<short-slug>`), rules for the Open Graph image, a rule that every post about an owned item opens with the sentence "Disclosure: <Company> is owned by our publisher." and that no owned item is paid-promoted from the publication's accounts, a cap of 25 per cent on owned items in the social stream (tighter than the 40 per cent editorial cap, because feeds are where promotion is most visible), and a launch-week plan. None of the accounts exists yet (`docs/OUTSTANDING.md` item A5); the `social_accounts` table is empty and the footer shows no icons until it is filled.

---

## 10. Roadmap and phases

All dates count from 6 December 2026.

### Phase 0: build (complete, 6 December 2026)

The repository as described in this study: platform, schema, design system, content pipeline, twenty-four drafts, policy pages, templates, calendar, tests and documentation. Verified by `docs/TESTING.md`.

### Phase 1: launch prerequisites (target: 6–19 December 2026)

| Week | Task | Owner | Reference |
|---|---|---|---|
| 6–9 Dec | Decide the branding direction (A recommended); legal publishing entity confirmed as PETIC Holding on 7 Dec; name the editor and the signatories for the two opinion pieces | Owner | `docs/OUTSTANDING.md` A1, A2, A6 |
| 6–9 Dec | Create Supabase, Vercel and Resend accounts; apply migrations; load the seed as drafts; sign in to become admin; set environment variables | Developer | `docs/DEPLOYMENT.md` |
| 6–12 Dec | Confirm each company's affiliation and parent; approve the eight policy pages (counsel to read privacy and terms) | Owner | A3, A7 |
| 8–12 Dec | Verify email domain (SPF, DKIM, DMARC); send a test issue; create social accounts and enter handles | Developer, social lead | A4, A5 |
| 8–16 Dec | Editorial pass on the launch stories: review notes, sources reopened, quotes requested, Clinic Manager pricing confirmed | Editor | B1–B5, C |
| 12–16 Dec | Drive the CMS end to end against the live database; fix anything found | Developer | `docs/TESTING.md` known gaps |
| 16–19 Dec | Publish the first three stories; submit sitemaps; create the Publisher Center publication; measure Lighthouse | Editor, developer | §9.3 |

The calendar's original soft-launch date of Tuesday 8 December 2026 is two days after this study; it remains the target if owner inputs A1, A2 and A4 arrive within the first two days. Otherwise the realistic first publication is the week of 15 December, and the calendar's week-by-week plan shifts by one week, with the reconciliation that `docs/OUTSTANDING.md` B11 anticipates.

### Phase 2: the first 90 days (to 7 March 2027)

- Publish the remaining launch drafts at the calendar's pace, then three originals a week plus briefs.
- Bring the owned share under 40 per cent from January by filling the evergreen slots with independent stories.
- Native review and publication of the four Arabic article drafts and the eight Arabic policy pages in launch week or the week after; a further Arabic translation each week from January.
- Newsletter: one issue a week from launch, two from February if confirmed subscribers exceed roughly 300 (estimate).
- Coverage of Web Summit Qatar (31 January–3 February 2027) as an independent story, with any group participation disclosed (B4).
- Collect the first consented customer testimonials using the templates; publish none without the signed pack (B6).
- Monthly review (section 13) of corrections, owned share, analytics and subscriber growth against the KPIs.
- Technical: enable `pg_cron` if the plan allows; add IndexNow; measure and tune Core Web Vitals; decide on compute size for Supabase.

### Phase 3: growth (March 2027 onward, sequenced by evidence)

| Milestone | Precondition | Notes |
|---|---|---|
| Arabic parity | A native Arabic editor on the team; at least a third of stories translated by March | Section fronts in both languages carry equal weight; consider direction C elements for the Arabic edition |
| Video | A consistent run of interviews worth filming | YouTube embeds already supported; a `featured_video` homepage slot exists in `placement_slot` |
| Events | A reader base that attends | Start with a quarterly briefing in Doha; the `event` article kind and submissions kinds exist |
| Memberships | Sustained return visits and a newsletter list in the thousands | No paywall is built by decision; a membership (supporter) tier would need a payments integration and is deliberately deferred |
| Automated cross-posting | Social accounts with API access | Environment variables are reserved; implement `after()`-based posting on publish |
| Search upgrade | Complaints about search quality or tens of thousands of stories | Postgres FTS is adequate at launch (research note B5) |

---

## 11. Testing and deployment

### 11.1 Automated checks

| Check | Command | What it covers | Result recorded in `docs/TESTING.md` |
|---|---|---|---|
| Types | `npm run typecheck` | Whole project | 0 errors |
| Lint | `npm run lint` | ESLint, Next rules | 0 problems |
| Content build | `npm run content:build` | Zod validation and editorial rules over all content; covers; bundle; seed SQL | 40 articles (34 English, 6 Arabic; 24 real drafts and 10 labelled sample items including 3 scored reviews), 7 companies plus one clearly labelled sample profile (sample content to be replaced), 2 authors, 16 pages, 3 newsletters, 3 sample testimonials (counts as of 10 December 2026, after the news-portal restyle) |
| Unit tests | `npm run test` | `tests/unit/home.test.ts` (homepage builder), `request.test.ts` (spam heuristics, in-memory rate limiter, referrer parsing), `seed.test.ts` (bundle integrity, owned share per month), `utils.test.ts` | 26 tests in 4 files passed |
| End-to-end | `npm run test:e2e` | `tests/e2e/smoke.spec.ts`: 7 smoke tests over the public site in seed mode on port 3100 (`playwright.config.ts`) | 7 passed |
| Build | `npm run build` | Production build | 42 pages |
| Schema | `npm run db:check` | `scripts/db-check.sh` replays migrations and seed on a scratch Postgres | 34 tables |

Database behaviours (RLS, triggers, RPCs) were verified by hand against the scratch database and recorded, with sixteen screenshots of the public pages and the CMS in `docs/screenshots/`. Known gaps, recorded honestly in `docs/TESTING.md`: the CMS has not been driven in a browser against a live Supabase project; no Arabic article existed when the tests were run (four drafts have since been added, unreviewed); Resend and the Anthropic API have not been called with real keys (both have dry-run paths); the December owned share is 68 per cent.

### 11.2 Deployment

`docs/DEPLOYMENT.md` gives the sequence: create a Supabase project (Postgres 16), apply the migrations in order, run the seed (drafts), enable email sign-in, sign up the first user (who becomes admin); create the Vercel project from the repository, set the environment variables from `.env.example` with `CONTENT_SOURCE=supabase`, deploy; confirm that the two crons in `vercel.json` are active (`/api/cron/publish` every five minutes, `/api/cron/digest` every fifteen); create a Resend domain and verify its DNS records; set `NEXT_PUBLIC_SITE_URL` to the production origin; then complete the search-engine steps in section 9.3. Backups: Supabase Pro includes daily backups; point-in-time recovery is an add-on to consider once the archive is the business.

### 11.3 Seed mode for previews

Because the repository adapter can run from `content/generated/content.json`, any branch deploys to a preview URL with no database and shows real content with `SEED_HONOUR_DATES=false` so that future-dated stories are visible to reviewers. The Playwright suite uses the same mode, which keeps end-to-end tests independent of network and credentials. Form submissions in that mode are written to `.data/inbox.jsonl` so that nothing is lost.

---

## 12. Costs

Every figure below is an estimate to be confirmed against current price lists and the owner's actual usage; they are drawn from `docs/study/research-notes-seo-and-tech.md` Parts B5–B10 and from the model prices recorded there in late 2026.

### 12.1 Infrastructure (monthly, US$)

| Item | Launch | Growth | Notes |
|---|---|---|---|
| Vercel Pro | 20–40 | 40–100 | One or two seats at $20 each with $20 usage credit; Hobby is non-commercial and not suitable for a publication (estimate) |
| Supabase Pro | 25 | 40–100 | $25 base with compute credits for a Micro instance; Small compute (~$15) is the usual first upgrade; PITR add-on ~$100 if required later (estimate) |
| Resend | 0–20 | 20–90 | Free tier for the first thousands of emails; Pro about $20 for 50,000 emails a month (estimate) |
| Anthropic API (assistant) | 20–60 | 60–250 | Depends on use; the research notes estimate roughly $100–250 a month at thirty assisted articles a day, far above launch volume (estimate) |
| Domain and DNS | 1–3 | 1–3 | Renewal of washingtontoday.net; DNS at the registrar or Cloudflare free (estimate) |
| Fonts | 0 | 0 | All four families are open-source (SIL Open Font License) and self-hosted |
| Google Analytics 4 | 0 | 0 | Optional; free; consent-gated |
| Social scheduling tools | 0 | 0–50 | Manual at launch; a scheduler is optional later (estimate) |
| **Total** | **≈ 70–180** | **≈ 250–500** | Matches the ranges in research note B10 |

### 12.2 People

The repository does not contain salary data; these are role descriptions, and any figure must come from the owner's own market knowledge.

| Role | Load at launch | Responsibilities |
|---|---|---|
| Editor | Full time | Commissioning, standards, approvals, corrections, the monthly review; signs the launch editorial |
| Writer | Full time | Three originals a week plus briefs; company profile updates; newsletter copy |
| Arabic editor or translator | Part time, rising | Reviews AI-drafted translations; writes Arabic deks and social copy; aims at parity in Phase 3 |
| Social lead | Part time (may be the writer) | Distribution per the social strategy; UTM discipline; community replies |
| Developer | Part time (retainer) | Dependency updates, migrations, incidents, small features; roughly a day a week at launch (estimate) |

### 12.3 One-off and contingent costs

Legal review of the privacy and terms pages by Qatari counsel; photography when people are profiled; event costs if Phase 3 proceeds; a paid search service if Postgres search is ever outgrown. None is budgeted in the repository.

---

## 13. Maintenance and operations

### 13.1 Routine

| Cadence | Task | Reference |
|---|---|---|
| Weekly | Review the dashboard queue (awaiting review, pending reviews, new submissions); publish on schedule; send the newsletter | `/admin` |
| Weekly | Dependency check; apply patch releases of Next.js, Supabase clients, Tiptap, Resend; run typecheck, lint, tests before deploy | `package.json`, `docs/TESTING.md` |
| Monthly | Owned-share review: count published stories by disclosure for the month and record it; must be at or below 40 per cent from January 2027 | Standards document; `tests/unit/seed.test.ts` for seed content |
| Monthly | Corrections log review; confirm every correction is dated and visible | `/admin/articles/{id}`; `corrections` table |
| Monthly | Content audit: broken external links in `sources`, stale facts in company profiles, achievements still unverified | `content/companies/*.yaml` review notes |
| Monthly | Analytics review against KPIs; subscriber growth, bounces and unsubscribes | `/admin/analytics`, `/admin/subscribers` |
| Quarterly | Rotate `CRON_SECRET` and API keys; review Supabase auth settings and user roles; review the activity log for anomalies | `.env.example`, `/admin/users`, `/admin/activity` |
| Quarterly | Policy pages reviewed and re-dated if changed | `content/pages/*.md` |

### 13.2 Backups and data

Supabase daily backups (seven days on Pro); consider PITR when the archive justifies it. Independently of the database, every article has a full revision history in `article_revisions`, and the content pipeline means that the launch content also exists as Markdown in git. The subscriber list can be exported by an admin (logged). Page views are purged after 90 days by `purge_old_page_views()`; aggregated daily stats are kept.

### 13.3 Migrations policy

Schema changes are SQL files added to `supabase/migrations/` in numbered order, never edits to applied files; each is tested with `npm run db:check` before deployment; RLS policies travel with the tables they protect; destructive changes are preceded by a backup. Type generation (`npm run db:types`) follows every schema change.

### 13.4 Security posture

- Row-level security on every table is the authority; server actions re-check roles with `requireStaff` but never rely on being the only guard (`supabase/migrations/20261206001100_rls.sql`, `src/lib/admin/session.ts`).
- The service-role key is read only in `createServiceClient` for cron, view recording, newsletter confirmation and uploads, and is never shipped to a component (`src/lib/supabase/server.ts`).
- Public forms are protected by a honeypot field, a minimum fill time of two seconds, a link count limit, an in-memory rate limiter and the database `check_rate_limit()` function; spam is dropped with a success response so that bots learn nothing (`src/lib/server/request.ts`).
- Readers receive no cookies; the view beacon's visitor hash rotates daily; GA4 loads only after consent with Consent Mode defaults denied for advertising (`src/components/view-beacon.tsx`, `src/components/layout/analytics.tsx`).
- Content security policy, HSTS, frame denial and `noindex` on the admin are set in `next.config.ts`; body HTML is sanitised at save with an allow-list of iframe hosts.
- Cron routes require a bearer `CRON_SECRET` in production (`verifyCronAuth`).
- Uploads are type- and size-limited server-side; achievements and reviews are hidden until verified or approved.

### 13.5 Incident handling

If a published story must be withdrawn, an editor uses "Unpublish" (which archives) rather than deletion; published articles cannot be deleted. The standards require that an archived URL keep a dated notice explaining the withdrawal; the implementation today removes an archived article from the `published_articles` view, so its URL returns the 404 page unless a redirect is added. Serving an archival notice page for archived slugs is a small follow-up to bring the code in line with the standard. If an error is found, a correction is added rather than a silent edit. If email delivery fails, `newsletter_deliveries` shows which subscribers were reached and a resend is idempotent. If Supabase is unreachable, the public site can be redeployed with `CONTENT_SOURCE=seed` as a read-only fallback of the last built bundle.

---

## 14. Open decisions and owner inputs

The authoritative list is `docs/OUTSTANDING.md`, which orders items as A (blocks launch), B (blocks a story or feature), C (facts to verify per story) and D (known limitations of the build). The items the owner must settle personally are:

1. **Legal publishing entity** (A1). Resolved on 7 December 2026: PETIC Holding, now named in `content/settings.yaml` and `content/pages/ownership.md`. Required: registered name, jurisdiction, registration number if it is to be shown, postal address.
2. **Named editor and signatories** (A2). Every draft is bylined to the Editorial Desk. The launch editorial and the two opinion pieces need a real name, title, bio and photograph with permission. Mariam Freijeh's profile exists with a bio pending approval.
3. **Ownership chain** (A3). Which of PETIC Holding, PETIC International, Engaz Energy, Al Khalejia Alduwaliya, LA EDEL and Lusail Corp are part of the group that owns the publication; the directory treats them as affiliated by over-disclosure because the relationship is not stated in any repository (`docs/study/02-company-and-product-inventory.md` §8).
4. **Branding direction** (A6). Approve A or choose B or C (section 2).
5. **Accounts** (A4). Supabase, Vercel, Resend and DNS under the owner's control; no credentials from the other repositories were used.
6. **Social accounts** (A5). None is confirmed to exist; handles are needed or channels dropped from the strategy.
7. **Policy approval** (A7). Editorial standards, ownership, corrections, privacy and terms as published commitments; counsel to read privacy and terms.
8. **Clinic Manager pricing** (B1). QAR 490 / 990 / 1,790 a month is approved for the product site; confirm whether and how it may be quoted editorially.
9. **Product names** (B2). Clinic Manager's name and domain are open roadmap items.
10. **Web Summit participation** (B4). No participation by any group company is recorded anywhere; the Web Summit story says so. Confirm plans for 31 January–3 February 2027.
11. **Consent to report internal documents** (B5). Several owned-company stories draw on roadmaps, architecture notes and a decisions log; written approval per story or passages removed.
12. **Customer stories and reviews** (B6). No real customer with consent exists in any repository; `content/reviews/` is empty and the pages show empty states. Names of willing customers and the signed permission pack are needed before anything is published.
13. **Executive names and the demo clinic** (B7, B8). "Sheik Salah" is the only executive named on any group site; "Avenir clinic – West bay" is the demo organisation; confirm spellings, titles, quotability and that no real clinic is named.
14. **Arabic translations** (B10). A native Arabic editor to review the four article drafts and eight policy pages now in `content/articles/*.ar.md` and `content/pages/*.ar.md` before any is published, and to own the translation queue thereafter.
15. **Launch schedule** (B11). Confirm the launch week so that the drafts, the calendar and the three newsletter issues can be reconciled.

Decisions taken by the project and open to the owner's reversal are recorded in `docs/DECISIONS.md`: no comments, no paywall, no page builder, AI as suggestions only, no reader cookies, the 40 per cent cap and its launch exception, the repository adapter, RLS as the authority, direction A, and the typographic cover policy.

What this study could not verify from the repository, and therefore presents as "to be confirmed", is listed in `docs/OUTSTANDING.md` and repeated in brief: the legal entity; the affiliation of the PETIC companies, Lusail Corp and LA EDEL; Clinic Manager's pricing permission; Web Summit participation; social handles; any customer, award, press coverage or testimonial (none was found); the PETIC "N+" project figures (77+ and 100+ appear on different pages); every external statistic cited in the drafts; and all cost figures, which are estimates. The repository is explicit about each of these, and the publication's own standards require that none of them be stated as fact until it is.

---

*End of study.*
