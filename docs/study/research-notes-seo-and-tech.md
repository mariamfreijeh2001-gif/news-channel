# Research Notes: SEO for News Publishers and Technical Stack Verification

**Project:** washingtontoday.net, bilingual (English / Arabic, RTL) technology and business publication
**Stack under evaluation:** Next.js + TypeScript + Supabase (Postgres) + Vercel + Resend, custom CMS
**Date of research:** 2026-12-06
**Provenance legend:** each concrete fact is tagged `[verified via npm]`, `[from search]` (web search on 2026-12-06, see Sources), or `[recalled]` (model knowledge, not re-verified today; treat as "probably right, confirm before relying on it").

---

## Part A. SEO for news publishers (2025-2026)

### A1. Google News, Publisher Center and Top Stories

**Eligibility model.** Google no longer has an "apply to Google News" step. All web content is automatically considered for Google News surfaces (News tab, news.google.com, Top Stories, Discover) as long as it complies with Google Search's general policies, spam policies and the Google News content policies. Publisher Center is used to claim/verify a publication, set branding, and manage sections, but it is not a gatekeeper for inclusion. `[from search: support.google.com/news/publisher-center/answer/6204050, /answer/9607025]`

In 2025 Google moved Publisher Center to automatically generated publication pages; you still add and verify your site there (domain verification via Search Console), but hand-curated "sections" matter less than before. `[from search: /answer/15898024]`

**Transparency policy (what Google explicitly looks for).** Google's transparency policy asks whether an ordinary reader could assess the site's credibility. The concrete items it names: `[from search: Google News transparency policy, Search Engine Land coverage]`

- Site-level: a mission statement / editorial standards page, staff bios, ownership information, and *non-generic* contact details (a named editorial contact, physical address or at least a working editorial email, not just a contact form).
- Article-level: clear publication date and time, author byline, clear separation of byline/date from the article's first sentence, and labelled sponsored/opinion content.
- Google notes it considers regional norms (e.g. regions where naming journalists is risky), which is relevant to an Arabic-language edition covering sensitive topics, but the safe default for a Washington-datelined tech/business title is full bylines.

**Content policies to design around** (each should map to a CMS rule): no deceptive practices (e.g. misrepresenting the publisher, fake datelines), clear labelling of ads and sponsored content, no misleading dates (do not "bump" `datePublished` on light edits; use `dateModified`), no "scraped"/aggregated content without substantial added value, and no hidden text. Violations can produce a manual action visible in Search Console and removal from news surfaces. `[from search]`

**Top Stories carousel.** AMP has not been required since mid-2021; Top Stories is driven by the same signals as Search plus freshness, news-specific quality and page experience. Industry measurements cited by WordLift found >97-99% of Top Stories results come from sites also present in Google News, so treating Google News eligibility as a prerequisite is the right mental model. Practical requirements that recur across Google's guidance: `[from search: developers.google.com/search/blog/2021/07/google-news-top-questions, wordlift.io checklist, Search Engine Land]`

1. `NewsArticle` JSON-LD with `headline`, `image` (multiple aspect ratios), `datePublished`, `dateModified`, `author` (with `url`), `publisher`.
2. A news sitemap updated within minutes of publishing.
3. Fast mobile pages (CWV "good" at p75).
4. Unique, timely reporting; headlines in the HTML `<title>`/`<h1>` matching the schema `headline`.
5. Bylines that link to author pages (Google's "latest articles from this journalist" feature and author highlighting are fed by author markup and author pages). `[from search: Search Engine Journal 410962]`

**CMS implications:** mandatory fields on publish = author (person, not "Staff" by default), primary image (>=1200px wide), dek, category, canonical slug, locale; required site pages = About/Mission, Editorial Standards, Corrections Policy, Ownership & Funding, Contact, Privacy, Terms, Author directory.

### A2. Sitemaps: news sitemap, regular sitemaps, sitemap index, image sitemaps

**Google News sitemap spec** `[from search: developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap]`

- Namespace: `xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"`.
- Per `<url>`: exactly one `<news:news>` block containing `<news:publication>` (`<news:name>` must match the publication name as Google sees it, and `<news:language>` as ISO 639 code, e.g. `en` and `ar`), `<news:publication_date>` (W3C datetime, with timezone, e.g. `2026-12-06T14:30:00+00:00`), and `<news:title>`.
- Only articles published in the **last 2 days**. Older URLs must be dropped (an empty news sitemap is fine).
- Max **1,000** `<news:news>` entries per file; split and use a sitemap index if more.
- Do not include `<lastmod>`-style freshness tricks; Google uses `publication_date`. Do not resubmit; Google re-crawls news sitemaps frequently once discovered. Reference it in `robots.txt` (`Sitemap:` lines) and submit once in Search Console.
- Because each `<url>` has one `<news:language>`, the simplest bilingual layout is **two news sitemaps** (`/sitemaps/news-en.xml`, `/sitemaps/news-ar.xml`) with separate `<news:publication>` names (e.g. "Washington Today" and "واشنطن اليوم") or one sitemap with mixed languages. Separate files are easier to debug in Search Console.

**Regular sitemaps** `[recalled, stable spec]`: `sitemap.org` protocol, 50,000 URLs / 50 MB uncompressed per file, use a sitemap index (`<sitemapindex>`) at `/sitemap.xml` pointing to per-type, per-locale files: `sitemap-articles-en-0001.xml`, `sitemap-articles-ar-0001.xml`, `sitemap-authors.xml`, `sitemap-categories.xml`, `sitemap-pages.xml`. Include `<lastmod>` only when it is accurate (Google has said it ignores lastmod when it is unreliable). Next.js App Router supports `app/sitemap.ts` with `generateSitemaps()` for sharded sitemaps; the news sitemap should be a route handler (`app/sitemaps/news-en.xml/route.ts`) because it needs the `news:` namespace that the built-in helper does not emit. `[recalled: Next.js docs]`

**Image sitemaps** `[recalled, stable spec]`: `xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"`, `<image:image><image:loc>` per URL (up to 1,000 images per page). Google deprecated `image:caption`, `image:title`, `image:license`, `image:geo_location` in 2022; only `<image:loc>` matters. For a news site with one hero image per article, embedding `<image:image>` inside the article sitemap entries is enough; a separate image sitemap is unnecessary.

**hreflang in sitemaps:** alternative-language URLs can be declared in the regular sitemap with `<xhtml:link rel="alternate" hreflang="ar" href="..."/>`. For a 2-locale site, in-page `<link rel="alternate">` is simpler and is what Next.js `metadata.alternates.languages` emits; do one or the other consistently, not both with different data. `[recalled]`

### A3. Structured data: NewsArticle, Organization, Person, BreadcrumbList, WebSite

**Article vs NewsArticle vs BlogPosting.** Google documents all three as one "Article" feature; `NewsArticle` is the correct subtype for reported pieces, `Article` (or `AnalysisNewsArticle`, `OpinionNewsArticle`, `ReportageNewsArticle` subtypes of NewsArticle) for analysis/opinion. There are *no required properties* for the Article rich result, but Google's recommended set is effectively mandatory for news visibility: `[from search: developers.google.com/search/docs/appearance/structured-data/article]`

| Property | Guidance |
|---|---|
| `headline` | Concise; Google News guidance caps at **110 characters**; keep it identical to the on-page H1. |
| `image` | Array of URLs or ImageObjects in **16:9, 4:3 and 1:1**; each image ideally >= **1200 px wide** and at least **50,000 px** total (w x h); must be crawlable and indexable; representative of the article (not a logo). |
| `datePublished` | ISO 8601 with timezone offset. Should not change after publish. |
| `dateModified` | ISO 8601 with timezone; update only on meaningful edits. Google shows it in results. |
| `author` | Array of `Person` (or `Organization`); each with `name` and `url` pointing to a unique author page; every byline on the page must be in the markup. Optional `sameAs` (social), `jobTitle`. |
| `publisher` | `Organization` with `name`, `logo` (ImageObject, 112x112 px min, aspect ratio <= 2:1 recommended; keep a 600x60 "wide" and 112x112 square). `[recalled: Google logo guidelines]` |
| `mainEntityOfPage` | The canonical URL. |
| `inLanguage` | `en-US` / `ar` (helps disambiguate the bilingual edition). |
| `isAccessibleForFree` / `hasPart` | Only if you ever paywall. |

**Author pages / E-E-A-T.** Google added `ProfilePage` structured data (2023/2024) for author and user profile pages: `ProfilePage` with `mainEntity: Person` (`name`, `alternateName`, `description`, `image`, `sameAs`, `jobTitle`, `worksFor`). Internal author URLs in `NewsArticle.author.url` should resolve to a page carrying `ProfilePage` markup. E-E-A-T is not a ranking factor you can mark up; Google's quality rater guidelines treat first-hand experience, expertise, authoritativeness and trust as *evaluated from content and the site as a whole*. Markup only makes the signals legible. `[from search: Google article docs on ProfilePage; recalled: Google Search Quality Rater Guidelines]`

**Site-wide graph (one `@graph` on every page):** `[recalled, standard practice]`

- `Organization` (or `NewsMediaOrganization`, a schema.org subtype that Google does not treat specially but that is harmless and descriptive) with `name`, `url`, `logo`, `sameAs` (social profiles), `foundingDate`, `address`, `contactPoint`, and the publisher-trust properties Google surfaces in its "Organization" docs: `publishingPrinciples`, `ethicsPolicy`, `correctionsPolicy`, `ownershipFundingInfo`, `diversityPolicy`, `masthead`, `actionableFeedbackPolicy`. Each should be a real page.
- `WebSite` with `name`, `url`, `inLanguage`, `publisher`, and `potentialAction: SearchAction` (`target: "https://washingtontoday.net/search?q={search_term_string}"`, `query-input`). Google now rarely shows the sitelinks search box but the markup is cheap and still documented.
- `BreadcrumbList` on every article/category page (`Home > Technology > Article`), one per locale.
- `Person` on author pages (inside `ProfilePage`).
- Optional: `VideoObject` when embedding own video, `FAQPage` only for genuine FAQs (Google restricted FAQ rich results in 2023 to authoritative government/health sites, so skip for news), `LiveBlogPosting` for live coverage, `ClaimReview` only if you do fact-checking.

**Implementation note for Next.js:** generate JSON-LD server-side in the page component; use `schema-dts` (v2.1.0 `[verified via npm]`) for typing; inject with a `<script type="application/ld+json">` whose content is `JSON.stringify(data).replace(/</g, '\\u003c')` to avoid XSS via article text. `[recalled: Next.js docs]`

### A4. Canonical, hreflang, RTL and Arabic URL slugs

**Canonical.** One self-referencing `<link rel="canonical">` per page using the absolute URL with the locale prefix. Paginated category pages canonicalize to themselves (page 2 is its own canonical, not page 1). AMP is gone; no `amphtml` links. Tracking-parameter URLs (`?utm_...`) must canonicalize to the clean URL. `[recalled: Google canonicalization docs]`

**hreflang for en/ar.** `[from search: dev.to bilingual Next.js guide, intlayer hreflang guide; recalled: Google localized-versions docs]`

- Each page lists *all* versions including itself: `<link rel="alternate" hreflang="en" href=".../en/...">`, `<link rel="alternate" hreflang="ar" href=".../ar/...">`, `<link rel="alternate" hreflang="x-default" href=".../en/...">`.
- Annotations must be reciprocal and use absolute canonical URLs; a one-way link is ignored.
- `x-default` is for "no matching language": point it at the English URL (or at a language chooser if you build one). Do not point x-default at a redirecting root.
- Only emit hreflang pairs when a real translation exists. An English-only article should carry `hreflang="en"` + `x-default` only. The CMS must store the translation link (`translation_group_id` / `translated_from`) to make this trivial.
- Use `en` and `ar` rather than `en-US`/`ar-QA` unless you plan region-specific variants; broader codes match more users.
- Google recommends not auto-redirecting by `Accept-Language` or IP on the root; show a stable default and let users switch. If you must redirect `/` to `/en`, use 302/307 and keep both locale roots crawlable. `[recalled]`

**URL structure.** Subdirectories (`/en/...`, `/ar/...`) on one domain are the pragmatic choice over `ar.washingtontoday.net`: one Search Console property, one domain authority pool, simpler Vercel/Next config. `[recalled, consistent with Google guidance that all three approaches are acceptable]`

**Arabic slugs: transliterate vs native Unicode.** There is no explicit Google recommendation either way; Google handles percent-encoded UTF-8 (IRI) URLs correctly and the Search Console thread cited in results confirms non-English URLs do not harm ranking. The practical considerations from sources: `[from search: Yoast "Ask Yoast" on Arabic slugs, WPML docs/forums, wavect.io, Drupal thread, wikiplus guide]`

- Native Arabic slugs are readable in the browser bar and in Google results (Google renders them decoded), and keywords in the URL are a weak but positive signal in Arabic search.
- They look like `%D9%88%D8%A7%D8%B4%D9%86%D8%B7%D9%86` when copied into WhatsApp, Telegram, X, email, print, server logs and Slack, and bidi text mixing `/en/` with Arabic segments renders confusingly in RTL contexts.
- Transliterated slugs (`/ar/akhbar/...`) are ugly to Arabic readers and inconsistent (no standard romanization), and offer little SEO benefit.
- A third option, used by several large bilingual sites: **language-independent, English-ish or ID-based slugs shared across locales** (e.g. `/ar/tech/openai-raises-40b` or `/ar/tech/2026/12/openai-raises-40b-1a2b3c`), which makes hreflang pairing trivial and avoids a slug-translation table.

**Recommendation for this project:** allow native Arabic slugs (auto-generated from the Arabic headline, normalised: strip tashkeel/diacritics, unify alef forms, replace spaces with `-`, cap at ~80 chars), stored as the decoded Unicode string, served with proper percent-encoding; include a short stable article ID at the end of *both* locale slugs so editors can rename titles without breaking links, and auto-create 301s on slug change. Provide a "copy short link" (`wt.net/a/1a2b3c` or `/s/1a2b3c`) for social sharing so the encoding problem disappears in practice. Mark this decision for editorial sign-off; both approaches are defensible.

**RTL best practices** `[from search: element8.ae, shadcn RTL docs, dev.to RTL articles; recalled]`

- `<html lang="ar" dir="rtl">` set per locale in the root layout; `lang` also drives hyphenation, font fallback and screen readers.
- Use CSS logical properties everywhere (`margin-inline-start`, `padding-inline`, `text-align: start`, `inset-inline-end`); Tailwind v4 has `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, and `rtl:`/`ltr:` variants; shadcn/ui added first-class RTL in January 2026 (`rtl` flag in `components.json`, `DirectionProvider`, and `npx shadcn@latest migrate rtl` rewrites physical classes to logical ones).
- Mirror directional icons (arrows, chevrons, "back"), do not mirror logos, media controls, clocks, or charts' axis conventions unless the chart is time-based reading right-to-left (usually keep LTR for numeric charts).
- Numbers: decide on Western Arabic numerals (0-9) vs Eastern Arabic (٠-٩); most Gulf tech/business publications use Western digits. Use `Intl.NumberFormat('ar-QA', { numberingSystem: 'latn' })`.
- Arabic needs ~15-20% larger line-height and slightly larger base size than Latin at the same perceived size; set a separate `--font-ar` and `--leading-ar` token.
- Bidi isolation: wrap Latin brand names/code inside Arabic text in `<bdi>` or `unicode-bidi: isolate`; URLs and `@handles` in Arabic sentences otherwise reorder badly.
- Form inputs: `dir="auto"` on free-text fields in the CMS so editors can paste either language.

### A5. Open Graph, Twitter cards, dynamic OG images

`[recalled; stable specs, cross-checked against next/og docs]`

- Open Graph: `og:title`, `og:description`, `og:type=article`, `og:url` (canonical), `og:image` (+ `og:image:width/height/alt`), `og:site_name`, `og:locale` (`en_US`, `ar_AR`; use `og:locale:alternate` for the other), `article:published_time`, `article:modified_time`, `article:author` (URL), `article:section`, `article:tag`.
- Twitter/X: `twitter:card=summary_large_image`, `twitter:site=@handle`, `twitter:creator`, `twitter:title/description/image`. X still reads OG tags as fallback.
- Recommended image: **1200 x 630 px** (1.91:1) for OG/LinkedIn/Facebook/X large card; under 1 MB (ideally < 300 KB); PNG or JPEG; WhatsApp/Telegram prefer < 600 KB and square-ish crops for thumbnails. Keep key text within the central 1200x600 safe area because some clients crop to 1:1 or 2:1.
- LinkedIn caches aggressively; use the Post Inspector to refresh. Facebook: Sharing Debugger. X: no debugger anymore, cache ~7 days.
- Dynamic OG images in Next.js: `next/og` `ImageResponse` (built into Next, powered by Satori + resvg; `@vercel/og` 1.0.3 `[verified via npm]` is the standalone package, unnecessary when using Next 16). Create `app/[locale]/(site)/[category]/[slug]/opengraph-image.tsx` exporting `ImageResponse`; it runs at request time, so cache with `export const revalidate` or a long `Cache-Control` and generate on first share. Fonts must be loaded as ArrayBuffer (fetch the TTF/OTF from `/public` or the filesystem); Satori supports Arabic shaping only with a proper Arabic font (e.g. Noto Kufi Arabic / IBM Plex Sans Arabic) and `direction: 'rtl'` on the root flex container. Satori does not support variable fonts well; ship static weights for OG rendering. Each OG render counts as a function invocation, not as a Vercel image transformation.
- Also emit a static fallback `og:image` (site card) for category/home pages and for any article without a photo.

### A6. RSS 2.0 / Atom / JSON Feed, and Google Discover

**Feeds** `[recalled; stable specs]`

- Provide `/feed.xml` (RSS 2.0) per locale and per category (`/en/feed.xml`, `/ar/feed.xml`, `/en/technology/feed.xml`), advertised via `<link rel="alternate" type="application/rss+xml">`. Include `<atom:link rel="self">`, `<guid isPermaLink="true">`, `<pubDate>` RFC 822, `<dc:creator>`, `<category>`, `<description>` (summary) and optionally `<content:encoded>` (full text; many publishers include a truncated body to protect traffic), `<media:content url="..." medium="image" width="1200">` + `<media:thumbnail>` for hero images, and `<language>ar</language>`.
- Atom 1.0 is optional if RSS 2.0 is correct; JSON Feed 1.1 (`/feed.json`) is cheap to add with the `feed` npm package (6.0.0 `[verified via npm]`), which outputs RSS 2.0, Atom and JSON Feed from one model.
- Feeds matter for: Google Publisher Center (optional RSS source), Apple News (needs RSS or the Apple News Format), Flipboard, SmartNews, Feedly, Microsoft Start/MSN partnerships, newsletter automation and the "follow" feature in Chrome Android, which discovers RSS via the `<link rel="alternate">` tag.
- Cache feeds at the CDN for ~5 minutes; regenerate on publish via on-demand revalidation.

**Google Discover** `[from search: Google large-images case study; Search Engine Journal on Discover guidance; recalled: Discover docs]`

- Discover eligibility is automatic for indexed pages that meet content policies; no feed submission.
- Use large, high-quality images **>= 1200 px wide** and add `<meta name="robots" content="max-image-preview:large">` (Google's case study reported +30% CTR and far more visits for publishers after enabling large previews). Next.js: `metadata.robots.googleBot['max-image-preview'] = 'large'`.
- Avoid logos as the main image; avoid clickbait titles (Google explicitly demotes "withholding information" headlines in Discover); keep `datePublished` honest.
- Discover traffic is volatile; do not plan revenue on it.

### A7. Core Web Vitals (current thresholds) and Next.js tactics

**Thresholds (unchanged through 2026, assessed at the 75th percentile of CrUX field data per URL group):** `[from search: web.dev threshold definitions, multiple 2026 guides]`

| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP (Largest Contentful Paint) | <= 2.5 s | 2.5-4.0 s | > 4.0 s |
| INP (Interaction to Next Paint; replaced FID in March 2024) | <= 200 ms | 200-500 ms | > 500 ms |
| CLS (Cumulative Layout Shift) | <= 0.1 | 0.1-0.25 | > 0.25 |

News sites typically fail CLS (ads, late-loading embeds, web fonts) and LCP (hero image). Tactics for this stack:

- **Hero image = LCP element.** Use `next/image` with `priority` (emits `fetchpriority="high"` + preload), explicit `width/height` or `fill` with a sized container (prevents CLS), `sizes` tuned to the layout, and AVIF/WebP via Vercel's optimizer. Serve the hero at 1200-1600 px max. `[recalled: Next.js docs]`
- **Fonts.** Self-host with `next/font/local` or Fontsource packages (see B1), `font-display: swap` for body and `optional` for decorative; preload only the two critical files (Latin serif + Arabic). Use `size-adjust`/`ascent-override` fallback metrics (next/font generates them automatically) to zero out CLS during swap. Arabic variable fonts are large (Noto Naskh Arabic variable ~ 300-500 KB); subset to the Arabic + Latin ranges you need.
- **Streaming and Partial Prerendering.** Next 16 Cache Components (`cacheComponents: true`) prerenders the static shell (header, article body from `'use cache'`) and streams dynamic holes (personalised nav, comments, "trending now") inside `<Suspense>`; this gives a static-fast LCP while keeping per-request bits. `[from search: nextjs.org/blog/next-16, next-16-4]`
- **Embeds.** Lazy-load third-party embeds (X, YouTube, Instagram) behind a click-to-load facade with a reserved aspect-ratio box; use `@next/third-parties` (16.5.0 `[verified via npm]`) for `YouTubeEmbed` (lite-youtube) and GA/GTM loading.
- **INP.** Keep client components small; the article page should be almost entirely Server Components; defer analytics/consent scripts with `strategy="lazyOnload"`; avoid long tasks on hydration (no giant Tiptap bundle on the public site, only in the CMS).
- **Ads** (if ever): reserve slots with fixed min-heights.
- Measure with Vercel Speed Insights (`@vercel/speed-insights` 2.1.1 `[verified via npm]`) or the `web-vitals` library sending to your own endpoint; watch CrUX in Search Console's Core Web Vitals report.

### A8. Analytics, Search Console, consent (GDPR / Qatar PDPPL), privacy-friendly alternatives

**Search Console.** Verify the domain property (DNS TXT at Cloudflare) so `http/https`, `www`, and both locales are covered; submit the sitemap index and both news sitemaps; monitor "News" and "Discover" performance tabs (they appear once you have impressions), Core Web Vitals, manual actions, and the new generative-AI grounding toggle Google added in Search Console (lets owners opt out of AI features; leave it on). `[from search: blog.google new controls; recalled]` Also register in **Bing Webmaster Tools** (import from GSC) and enable IndexNow (see A10).

**GA4.** Load via `@next/third-parties/google` `GoogleAnalytics` or GTM; set `consent` default to denied (Consent Mode v2: `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`) and update on consent. Server-side GTM is unnecessary at this scale. `[recalled]`

**GDPR** applies to EU/EEA readers regardless of where the publisher is; the ePrivacy rules require prior opt-in for non-essential cookies/local storage (analytics included unless using a cookieless, non-identifying tool that your DPA considers exempt, as CNIL has accepted for properly configured Matomo/Plausible-style tools). `[recalled]`

**Qatar PDPPL (Law No. 13 of 2016) and its 2020-2021 guidelines** `[from search: Chambers Data Protection & Privacy 2025/2026 Qatar chapter, PwC, flexyconsent, consentstack]`

- No separate ePrivacy-style cookie article; cookies fall under the general consent framework. Strictly necessary cookies can be set without consent; analytics, advertising, personalisation and third-party tags require prior, explicit, unambiguous consent. Implied consent is not recognised (Chambers).
- The Compliance and Data Protection Department (CDP, under MCIT) guidelines expect a privacy notice, a lawful basis, data-subject rights handling, and breach notification; direct-marketing (newsletters) requires opt-in and easy opt-out.
- Vendor sources state cookie walls are prohibited (unverified against the statute).
- Fines up to QAR 5,000,000 (~USD 1.37 M).
- Practical design: a consent banner with equal-prominence "Accept"/"Reject" buttons, no pre-ticked boxes, granular categories, consent log stored server-side (Supabase table `consent_events` keyed by anonymous ID), newsletter double opt-in.

**Privacy-first analytics alternatives** `[recalled pricing; confirm before budgeting]`

- **Plausible** (EU-hosted, cookieless, no consent needed under most DPA guidance): ~$9/mo for 10k pageviews, $19/mo for 100k, $69/mo for 1M (annual billing discounts); self-hostable (Community Edition) for free.
- **Umami** (open source, cookieless): self-host on a small VPS or Vercel + Supabase for ~$0-10/mo; Umami Cloud Hobby free up to 100k events/mo, Pro ~$20/mo.
- **Vercel Web Analytics** (`@vercel/analytics` 2.0.1 `[verified via npm]`): cookieless; Hobby includes a small allowance, Pro includes 25k events/mo then paid per 100k.

**Recommendation:** run Plausible or Umami as the primary, consent-free dashboard for editors (real-time "what is hot" wall), and load GA4 only after consent for advertising/attribution needs. This keeps the consent banner optional in Qatar/GCC for readers who reject and still gives editors numbers.

### A9. Indexing hygiene

`[recalled: Google Search Central docs on pagination, 404/410, redirects, robots meta; stable guidance]`

- **Pagination:** `rel=next/prev` has been ignored by Google since 2019. Use clean paginated URLs (`/en/technology?page=2` or `/en/technology/page/2`), self-canonical each page, link pages sequentially plus "first/last", and keep the first page as the hub with the most internal links. Do not `noindex` page 2+ (it cuts crawl paths to older articles); do not canonicalize them to page 1. Infinite scroll must have paginated URL equivalents (`history.pushState`).
- **Category pages:** index them; give each a unique intro paragraph and description; they are your topical hubs.
- **Tag pages:** index only tags with >= N (say 5) articles and a curated description; `noindex,follow` thin tags; never create tags from free-text without editorial control (tag sprawl is the classic news-site index-bloat problem). Enforce in the CMS: tag = controlled vocabulary with slug, description per locale, `is_indexable` flag.
- **Author pages:** index (they carry E-E-A-T); paginate the article list.
- **Search results, admin, preview, API, draft URLs:** `noindex` via `X-Robots-Tag: noindex` header for `/admin/*`, `/api/*`, `/preview/*`, `/search*`; plus `Disallow` in robots.txt for admin/api (robots.txt blocks crawling, not indexing, so use both). Preview URLs should additionally require a signed token and `Cache-Control: private, no-store`.
- **404 vs 410:** return 410 Gone for deliberately removed articles (faster drop from index); 404 for never-existing URLs; never soft-404 (200 with "not found" body). Keep a `redirects` table (`from_path`, `to_path`, `status`, `locale`, `created_by`) with 301 for permanent moves and automatic entries when a slug changes; serve from `proxy.ts` with an in-memory/edge-cached map or from Next `redirects()` for static ones. Avoid chains (> 1 hop) and loops; audit monthly.
- **Unpublishing:** if an article is unpublished for legal reasons, serve 410 and remove from sitemaps and feeds in the same revalidation.
- **Duplicate content between locales** is not a problem with hreflang; duplicates *within* a locale (same article in two categories) must share one canonical URL (primary category).
- **Trailing slashes, case, `www`:** pick one canonical form (`https://washingtontoday.net`, no trailing slash) and 308-redirect the rest at the edge.
- **robots.txt:** allow Googlebot-News, Googlebot-Image; decide explicitly on AI crawlers (`GPTBot`, `ClaudeBot`, `CCBot`, `PerplexityBot`, `Google-Extended`). Blocking `Google-Extended` does not affect AI Overviews (those use the normal Googlebot index). `[from search: Google AI features doc]`

### A10. AI search visibility (AI Overviews / AI Mode, llms.txt, IndexNow, Bing)

- **Google's official position (guide "AI features and your website", published May 2026 and updated since):** no special optimisation; a page is eligible for AI Overviews/AI Mode citations if it is indexed and eligible for a snippet. Standard snippet controls apply: `nosnippet`, `max-snippet:N`, `data-nosnippet` on page sections, and `noindex` remove content from AI features too. Structured data and ordinary SEO (clear headings, direct answers, author/date clarity, fast pages) are what matters. Google explicitly says `llms.txt` is not used. `[from search: developers.google.com/search/docs/appearance/ai-features; Search Engine Land 459422; SERoundtable]`
- **llms.txt:** Ahrefs' 137k-site study found 97% of llms.txt files are never requested by AI bots; no major AI system has committed to it. Cheap to generate (a Markdown index of sections and top articles), so you can ship it for completeness, but it should not be in the SEO plan. Chrome's Lighthouse has an experimental "agentic browsing" audit that checks for it, which is the only real signal in its favour. `[from search: ahrefs.com/blog/llmstxt-study, SEJ]`
- **IndexNow** (Bing, Yandex, Seznam, Naver; Google does not participate): a single `POST https://api.indexnow.org/indexnow` with your key and the list of changed URLs on every publish/update/unpublish gets near-instant Bing indexing, which feeds Copilot, Bing News and DuckDuckGo. Implement in the publish pipeline (fire-and-forget from a route handler or a Supabase database webhook). `[recalled: indexnow.org protocol]`
- **Bing Webmaster Tools** added an "AI Citation Share" metric (preview) covering Copilot/Bing answers. `[from search: SEJ 579942]`
- **Practical AI-visibility checklist:** answer-first paragraphs under each H2, explicit entity names, a dated "Key facts" block, author credentials, consistent `Organization.sameAs` (Wikidata/Wikipedia entry once notable), and fast, non-blocked pages. Decide on the AI crawler policy in robots.txt as an editorial/legal question (licensing vs reach), not a technical one.

---

## Part B. Technical stack verification

### B1. Package versions (all checked with `npm view <pkg> version` on 2026-12-06)

| Package | Latest | Notes |
|---|---|---|
| `next` | **16.5.0** (published 2026-12-02; `canary` 16.6.0-canary.5, `backport` 15.5.29) | `[verified via npm]` |
| `react` / `react-dom` | **19.3.1** | `[verified via npm]` |
| `typescript` | **7.0.2** | Go-native compiler, stable since 2026-07-08, ~10x faster type-checking; 7.1 expected to bring a new API; some webpack-based tooling lagged. Next 16 + Turbopack does not depend on the TS compiler API so it is fine. `[verified via npm; from search: devblogs.microsoft.com/typescript/announcing-typescript-7-0]` |
| `@supabase/supabase-js` | **2.120.0** | `[verified via npm]` |
| `@supabase/ssr` | **0.12.7** | `[verified via npm]` |
| `@supabase/postgrest-js` | 2.120.0 | `[verified via npm]` |
| `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/core`, `@tiptap/pm`, `@tiptap/extension-image` | **3.35.1** (`v2-latest` 2.27.3) | `[verified via npm]` |
| `lexical` / `@lexical/react` / `@lexical/rich-text` | 0.54.0 | still pre-1.0 `[verified via npm]` |
| `platejs` | 53.5.8 (`@udecode/plate` legacy name 49.0.0) | `[verified via npm]` |
| `zod` | **4.6.7** | `[verified via npm]` |
| `drizzle-orm` | 0.45.4 | `[verified via npm]` |
| `postgres` (postgres.js) | 4.2.0; `pg` 8.23.1 | `[verified via npm]` |
| `resend` | **6.42.0** | `[verified via npm]` |
| `react-email` | 6.11.19; `@react-email/components` 1.0.12 | `[verified via npm]` |
| `@vercel/og` | 1.0.3 (use built-in `next/og` instead) | `[verified via npm]` |
| `next-intl` | **4.16.3** | `[verified via npm]` |
| `next-international` | 1.3.1 | far less active `[verified via npm]` |
| `sharp` | 0.35.6 | `[verified via npm]` |
| `playwright` / `@playwright/test` | 1.65.2 | `[verified via npm]` |
| `vitest` | 5.1.2 | `[verified via npm]` |
| `@anthropic-ai/sdk` | 1.17.0 | `[verified via npm]` |
| `ai` (Vercel AI SDK) | **7.1.1** (`ai-v6` 6.0.343, `ai-v5` 5.0.296) | `[verified via npm]` |
| `tailwindcss` / `@tailwindcss/postcss` | **4.3.5** (`v3-lts` 3.4.19) | `[verified via npm]` |
| `shadcn` (CLI) | 4.24.1 | `[verified via npm]` |
| `@sentry/nextjs` | 11.23.0 | `[verified via npm]` |
| `@vercel/analytics` / `@vercel/speed-insights` | 2.0.1 / 2.1.1 | `[verified via npm]` |
| `@next/third-parties` | 16.5.0 | `[verified via npm]` |
| `eslint` | 10.16.0 | `[verified via npm]` |
| `feed` | 6.0.0; `rss` 1.2.2; `next-sitemap` 4.2.3 (unneeded with App Router) | `[verified via npm]` |
| `schema-dts` | 2.1.0 | `[verified via npm]` |
| `unsplash-js` | 8.0.1 | `[verified via npm]` |
| `slugify` 1.6.9; `@sindresorhus/transliterate` 3.1.0 | for optional romanised slugs | `[verified via npm]` |
| `voyageai` | 0.6.0 | `[verified via npm]` |
| `@vercel/blob` 2.9.0; `@upstash/redis` 1.41.1 | optional | `[verified via npm]` |

**Fontsource packages (all exist unless marked):** `[verified via npm]`

| Package | Version |
|---|---|
| `@fontsource-variable/newsreader` | 5.3.0 |
| `@fontsource-variable/inter` | 5.3.0 |
| `@fontsource/ibm-plex-sans-arabic` | 5.3.0 (no `-variable` package exists: `@fontsource-variable/ibm-plex-sans-arabic` NOT FOUND) |
| `@fontsource-variable/noto-naskh-arabic` | 5.3.0 (static `@fontsource/noto-naskh-arabic` 5.3.0) |
| `@fontsource/tajawal` | 5.3.0 |
| `@fontsource-variable/fraunces` | 5.3.0 |
| `@fontsource-variable/source-serif-4` | 5.3.1 |
| `@fontsource-variable/instrument-sans` | 5.3.0 |
| `@fontsource-variable/literata` | 5.3.0 |
| `@fontsource-variable/playfair-display` | 5.3.0 |
| `@fontsource-variable/noto-kufi-arabic` | 5.3.0 (static `@fontsource/noto-kufi-arabic` 5.3.0) |
| `@fontsource-variable/readex-pro` | 5.3.0 (static `@fontsource/readex-pro` 5.3.0) |
| Extras checked: `@fontsource-variable/cairo` 5.3.0, `@fontsource/cairo` 5.3.0, `@fontsource/almarai` 5.3.0, `@fontsource-variable/noto-sans-arabic` 5.3.0, `@fontsource/noto-sans-arabic` 5.3.0, `@fontsource/amiri` 5.3.0 | |

Note: for Next.js, `next/font/local` pointing at the Fontsource `.woff2` files (or `next/font/google` for Google-hosted families, which downloads at build time and self-hosts) gives automatic fallback-metric generation and preload; importing the Fontsource CSS directly works but skips those optimisations.

### B2. Next.js 16.x: what matters for this build

`[from search: nextjs.org/blog/next-16, next-16-3, next-16-4, next-16-5; upgrading/version-16 guide]`

- **App Router only** for new work; Turbopack is the default for `next dev` and `next build` since 16.0 (2-5x faster builds); webpack remains opt-in.
- **`proxy.ts` replaces `middleware.ts`** (16.0): rename file and export (`export default function proxy()`), runs on the Node.js runtime by default (not Edge). `middleware.ts` still works but is deprecated. next-intl's `createMiddleware` is used unchanged inside `proxy.ts`; the most common post-upgrade bug ("Unable to find next-intl locale") is simply forgetting the rename.
- **Cache Components** (`cacheComponents: true` in `next.config.ts`) replace `experimental.dynamicIO`/`experimental.ppr`: `'use cache'` directive at file/function/component level, `cacheLife()` profiles, `cacheTag()` + `revalidateTag()` (now with a required `cacheLife` profile argument, e.g. `revalidateTag('article-123', 'max')`), and Partial Prerendering built in. 16.4 (Nov 2026) made Cache Components the "recommended default" and added `partialPrefetching`. 16.5 (Dec 2, 2026) adds faster Turbopack production builds, remote-cache carry-over across deployments for `'use cache: remote'`, bundle-analysis improvements and experimental native Route Handlers (Go). Nothing is documented as "stable" in the sense of being on by default in a major; for a new project starting now, enabling `cacheComponents: true` from day one is the recommended path.
- **Caveat for i18n + Cache Components:** inside `'use cache'` functions you cannot call `headers()`/`cookies()`, which is how next-intl resolves the locale by default. The documented workaround is to read the locale from the `[locale]` route segment (`next/root-params` / `rootParams()`) and pass it explicitly into cached functions; next-intl issue #1493 tracks first-class support. Plan the data layer so every cached fetch takes `locale` as an argument. `[from search: aurorascharff/next-intl-cache-components demo]`
- **React 19.3** features (View Transitions, `useEffectEvent`, Activity) are usable; `after()` is stable for post-response work (e.g. firing IndexNow/social posts after publish).
- **`next/image`:** remote patterns must be allow-listed (`images.remotePatterns` for the Supabase storage host); set `images.formats = ['image/avif','image/webp']`, `minimumCacheTTL` high (images are immutable by URL), and `qualities` list. Vercel bills **image transformations** (unique source image + size + format combos) and cache reads, so keep `deviceSizes`/`imageSizes` lists short.
- **Runtime choice:** Node runtime for everything (Supabase SSR client, sharp, Resend); Edge runtime only for trivial redirects if at all. Vercel's Fluid compute makes Node functions cheap and warm, so the old "edge for speed" rationale is largely gone.

### B3. Editor choice: Tiptap 3 vs Lexical vs Plate

`[from search: dev.to Tiptap alternatives 2026, liveblocks editor comparison, tiptap.dev plate-vs-tiptap, velt.dev 2026; recalled for RTL specifics]`

| | Tiptap 3 (3.35.1) | Lexical (0.54.0) | Plate (53.5.8) |
|---|---|---|---|
| Engine | ProseMirror | own (Meta) | Slate |
| License | MIT core; paid "Tiptap Cloud/Pro" for collaboration, comments, AI, some UI | MIT | MIT; UI as shadcn components |
| Maturity | largest extension ecosystem, stable JSON schema, SSR-safe (`immediatelyRender: false`) | still 0.x; no 1.0 date; API churn | solid, but inherits Slate's perf ceiling and more custom code |
| Structured JSON output | yes (ProseMirror doc) | yes | yes |
| RTL / Arabic | ProseMirror handles bidi natively; set `dir` on the editor root; `TextDirection` extension exists in community; Arabic input/IME fine | good bidi (Meta uses it for Arabic/Hebrew in production); `dir` per block supported | Slate has had historic bidi/IME bugs; improved but riskier |
| Fit for a custom CMS | best balance; many open-source "notion-like" UIs (Novel, shadcn-editor) built on it | pick if you want Meta's long-term bet and accept 0.x | pick if the admin is already fully shadcn and you want block UI out of the box |

**Recommendation:** Tiptap 3 with the StarterKit + Image/Figure, Link, Table, Embed (oEmbed node), Pull-quote, and a custom `dir`/alignment attribute on paragraphs; store the ProseMirror JSON as the source of truth, render to HTML server-side (`@tiptap/html` / `generateHTML`) for the public site, and derive plain text for search/embeddings. Keep the editor bundle in the admin route group only.

### B4. Data access: Supabase client only vs Drizzle

- `@supabase/supabase-js` (PostgREST) enforces RLS automatically with the user's JWT, which is exactly what a role-based CMS wants on the request path. Use it for all user-facing and editor-facing reads/writes.
- Drizzle (0.45.4) or postgres.js (4.2.0) over the **Supavisor transaction pooler (port 6543)** for: migrations (`drizzle-kit`), complex joins/CTEs for the editorial dashboard, cron/batch jobs, full-text search queries with `ts_rank`, and `pgvector` similarity queries where PostgREST's RPC becomes awkward. Use a dedicated Postgres role with limited grants, not `postgres`.
- Keep schema migrations in SQL (Supabase CLI `supabase migration new`) or Drizzle; do not mix both as sources of truth. Recommendation: Supabase CLI SQL migrations as the single source (needed anyway for RLS policies, triggers, pg_cron, functions), Drizzle `pull`/introspection for typed queries if you want it, otherwise `supabase gen types typescript` + supabase-js only. Starting with supabase-js only is viable; add Drizzle when the first painful query appears. `[recalled; consistent with Supabase docs]`

### B5. Supabase best practices (2026)

**Auth with Next.js App Router (`@supabase/ssr` 0.12.7)** `[from search: supabase.com/docs/guides/auth/server-side/nextjs; supabase-js issues 1597/1702; answeroverflow threads]`

- Two clients: `createBrowserClient` (client components) and `createServerClient` with the `cookies()` adapter (`getAll`/`setAll`) for Server Components, Route Handlers and Server Actions; a third instance in `proxy.ts` to refresh the session cookie on every request (without it, sessions never refresh in Next 16; Supabase docs were updated for the `proxy.ts` rename).
- **`getClaims()` vs `getUser()`:** `getUser()` always calls the Auth server (network round trip, authoritative). `getClaims()` verifies the JWT locally against the project's JWKS when the project uses **asymmetric signing keys (ES256/RS256, available since 2025)**; with legacy symmetric HS256 keys it silently falls back to a `getUser()` call. Use `getClaims()` in `proxy.ts` and for page/route gating (fast), `getUser()` where you need freshness (role just changed, banned user, sensitive admin actions). Never trust `getSession()` on the server (reads unverified cookie data). Enable asymmetric JWT signing keys in the dashboard on day one; rotate later is harder.
- Store roles in **`app_metadata`** (server-writable only; `user_metadata` is user-writable and must never drive authorization).

**RLS patterns for a role-based CMS** `[from search: supabase.com/docs/guides/database/postgres/custom-claims-and-role-based-access-control-rbac; custom-access-token-hook docs]`

- Tables: `user_roles(user_id, role)` with `role` as a Postgres enum (`reader`, `contributor`, `author`, `editor`, `managing_editor`, `admin`), `role_permissions(role, permission)` with permissions like `articles.publish`, `articles.delete`, `users.manage`.
- A **Custom Access Token Hook** (Postgres function called by Auth before issuing a JWT) copies the role(s) into a `user_role` claim; `supabase_auth_admin` must be granted `usage` on the schema and `execute` on the hook; revoke execute from `authenticated`, `anon`, `public`. Supabase's own hook docs recommend **against** `SECURITY DEFINER` on the hook itself.
- An `authorize(requested_permission)` SQL function (`stable`, `security definer`, `set search_path = ''`) reads `auth.jwt() ->> 'user_role'` and checks `role_permissions`; RLS policies call `(select authorize('articles.publish'))`, wrapped in `select` so the planner evaluates it once per statement (the documented perf trick). Putting the role in the JWT avoids the classic recursive-RLS problem of policies that query a roles table that itself has RLS.
- Standard RLS rules: enable RLS on every table in `public`; index every column used in policies (`author_id`, `status`, `locale`); use `(select auth.uid())` not bare `auth.uid()`; prefer `using` + `with check` pairs; have the service-role key only in server-side jobs, never in the Next.js runtime that renders user requests.
- Example policy set for `articles`: readers `select` where `status = 'published' and published_at <= now()`; authors `select/update` own drafts; editors `select/update` all; `articles.publish` permission required for setting `status = 'published'` (enforce in a `before update` trigger that calls `authorize()` so the rule cannot be bypassed by a direct column update).
- Storage buckets: `media` bucket public-read for published assets (served via the CDN with image transformations), `private-uploads` for raw originals; RLS on `storage.objects` using the same `authorize()` helper (`storage.foldername(name)[1]` conventions for per-user folders).

**Storage and image transformations** `[from search: supabase pricing page/billing docs; recalled: storage docs]`

- Supabase Storage image transformations (`/render/image/public/...?width=1200&quality=80&format=origin`) are billed per **origin image** (100 included on Pro, then $5 per 1,000 origin images, billed in whole packages). Resizing happens on Supabase's CDN edge and outputs WebP automatically when the client accepts it. This is an alternative to Vercel image optimisation; for a news site with many images the two cost models differ: Vercel bills per *transformation* (unique size/format combos, 5k free on Hobby, ~10k included on Pro then ~$0.05/1k) and Supabase per *origin image*. **Recommendation:** upload originals to Supabase Storage, pre-generate a fixed set of renditions (e.g. 400/800/1200/1600 wide, plus 16:9 / 4:3 / 1:1 crops for schema) with `sharp` in a server action at upload time and store them as immutable files; serve via `next/image` with a custom `loader` that just picks the nearest pre-rendered width. That gives zero per-request transformation cost on either platform and deterministic schema images. Keep the Supabase transform endpoint for ad-hoc CMS thumbnails.
- File storage: Pro includes 100 GB, then ~$0.021/GB-month; egress 250 GB included then ~$0.09/GB (confirm on pricing page). Put Cloudflare in front only if egress becomes the dominant cost; Supabase's own CDN (Cloudflare-backed) already caches public objects.

**Scheduled publishing: `pg_cron` + `pg_net`** `[recalled: Supabase docs for pg_cron/pg_net/database webhooks; cross-checked with search that returned no contradiction]`

- `pg_cron` is available on all plans (Supabase extension); schedule `select publish_due_articles();` every minute: `update articles set status='published', published_at = scheduled_for where status='scheduled' and scheduled_for <= now() returning id`.
- The publish function should then call `net.http_post()` (`pg_net`) to a Next.js route handler (`/api/revalidate` with a secret header) that runs `revalidateTag('article:<id>')`, `revalidateTag('home:<locale>')`, regenerates sitemaps/feeds tags, fires IndexNow, and enqueues social posts. Alternatively use **Database Webhooks** (dashboard-configured triggers that call `pg_net` on insert/update/delete) for the same effect without writing the trigger yourself. Database webhooks are "at least once", unauthenticated by default beyond the headers you set, and have a short timeout (5 s), so the receiving route handler must respond fast and do real work in the background (`after()` in Next 16 or a job table).
- Make the cron job idempotent and the webhook handler idempotent (store `last_revalidated_version`).

**Edge Functions vs Next.js route handlers.** With Vercel Fluid compute, Next route handlers cover almost everything (they share code, env, auth). Use Supabase Edge Functions (Deno) only for things that must run even if the Vercel app is down or that Supabase triggers directly (Auth hooks over HTTP, Storage event processing, or webhooks you want close to the DB). Keep one place for business logic: Next.js. `[recalled]`

**Connection pooling with Vercel** `[from search: supabase.com/docs/guides/database/connecting-to-postgres/pooling-and-limits; Supavisor FAQ]`

- Supabase-js over HTTPS (PostgREST) needs no pooling.
- Direct Postgres from Vercel functions: use the **Supavisor transaction-mode pooler on port 6543** (shared pooler; Pro plans can also get a dedicated pooler). Transaction mode does not support named prepared statements: set `prepare: false` in postgres.js / Drizzle's `postgres` driver. Session mode (port 5432 via pooler) only for migrations. Vercel is IPv4-only for outbound, so always use the pooler hostname (which has IPv4) or buy the IPv4 add-on ($4/mo) for the direct host. PgBouncer is deprecated in favour of Supavisor.

**Full-text search (English + Arabic)** `[from search: Postgres FTS docs, youssef-jad fuzzy Arabic search, wassimbj FTS blog, dev.to multi-script FTS]`

- English: `to_tsvector('english', ...)` with a generated `tsvector` column weighted (`setweight(title,'A') || dek 'B' || body 'C'`) and a GIN index; `websearch_to_tsquery` for user input.
- Arabic: Postgres ships an `arabic` Snowball stemmer configuration, but it over-stems/under-stems (example from a practitioner: "فجوات" reduced to "جوا"), has no stop-word list by default, and does not handle clitics (و/ب/ل prefixes) or hamza/alef/taa-marbuta variation. Practical approach: (1) a `normalize_arabic(text)` immutable SQL function that strips tashkeel (U+064B-U+0652, U+0670), tatweel (U+0640), unifies أ/إ/آ -> ا, ة -> ه, ى -> ي; (2) a generated column `search_ar = to_tsvector('simple', normalize_arabic(title || ' ' || body))` (the `simple` config avoids the bad stemmer) with a GIN index; (3) a `pg_trgm` GIN index on `normalize_arabic(title)` for fuzzy/prefix matching and typo tolerance; (4) rank with `ts_rank_cd` plus `similarity()`; (5) optionally install a Hunspell Arabic dictionary via a custom text search configuration (requires superuser-ish file access, which managed Supabase does not give, so treat as unavailable). For a 2-locale site with tens of thousands of articles this is sufficient; if search quality becomes a product differentiator, add a hosted engine (Typesense/Meilisearch, both with Arabic tokenisation) later.
- Supabase also supports `pgvector` (semantic search), which sidesteps stemming entirely; hybrid (FTS + vector with reciprocal rank fusion) is the modern default and is documented by Supabase. `[recalled: Supabase hybrid search docs]`

**Backups / PITR** `[from search: supabase pricing]`: Pro plan includes daily backups retained 7 days; **PITR is an add-on at $100/month per 7-day retention window** (minute-granularity restore); it requires a compute instance of Small or larger. For a publication, daily backups + an application-level `article_versions` table (every save creates a version row, like WordPress revisions) is enough at launch; add PITR when the archive becomes the business.

**Plan baseline:** Pro at $25/mo per org includes $10 compute credits (one Micro instance), 8 GB database, 100 GB file storage, 250 GB egress, 100k MAU, and daily backups; compute upgrades (Small ~$15/mo, Medium ~$60/mo) are the usual first add-on. `[from search: supabase.com/pricing; third-party 2026 breakdowns]`

### B6. Vercel (2026)

`[from search: vercel.com/docs/plans/hobby, /docs/fluid-compute/pricing, cron usage-and-pricing, changelogs]`

- **Hobby:** free, non-commercial only (a publication with ads/sponsors is commercial; use Pro from launch). 100 GB fast data transfer, 1M edge requests, 4 Active-CPU-hours of functions, 5k image transformations, 100 cron jobs per project but minimum once-per-day cadence with +-59 min precision.
- **Pro:** $20 per member/month, includes $20 usage credit; on-demand pricing: Active CPU ~$0.128/hour, provisioned memory and invocations billed separately, 1 TB data transfer included then ~$0.15/GB, 10M edge requests then $2/M, image transformations ~5k-10k included then ~$0.05/1k, image cache reads/writes metered. Spend limits can be set. Cron: 100 per project, down to every minute. Function duration default 300 s, up to 1800 s (beta) on Pro.
- **Fluid compute + Active CPU pricing** are default for all new projects: you pay for CPU only while executing, concurrency is shared within an instance, cold starts are rare for a steady-traffic site. This makes server-rendered dynamic pages far cheaper than the 2023-era serverless model.
- **ISR / revalidation:** `revalidatePath()` and `revalidateTag(tag, profile)` from Server Actions or route handlers; with Cache Components, `cacheTag()` inside `'use cache'` functions and `cacheLife('hours')` etc. Use tags per article, per locale home, per category, per author, `sitemap`, `feed`. ISR writes go to Vercel's Data Cache (billed as part of data transfer/cache). Time-based revalidation on list pages (60-300 s) plus on-demand on publish is the standard news pattern.
- **Edge vs Node runtime:** Node (default) everywhere; the Edge runtime no longer has a cost or latency advantage worth its API restrictions.
- **Vercel Cron** is adequate for low-frequency jobs (newsletter digest, sitemap ping, social queue drain); publish-at-time scheduling should stay in `pg_cron` (minute precision, independent of deploys).
- Vercel is "legacy cron jobs -> Schedules (beta, with timezone support)"; write cron expressions in UTC for now.

### B7. Email: Resend and alternatives for 1k-50k subscribers

**Resend** `[from search: resend.com/pricing, resend docs "what is resend pricing", 2026 third-party guides]`

- Free: 3,000 emails/month, 100/day, 1 domain, 1-day (now 30-day per 2026 change) log retention.
- Pro: **$20/month for 50,000 emails**, 10 domains; Scale from $90/month (100k emails) up to ~$1,150 at ~2.5M; overage roughly $0.46-0.90 per 1,000 (sources disagree; check the page). Dedicated IP ~$30/mo on Scale. Monthly billing only.
- Broadcasts (marketing) + Audiences/Contacts: Broadcasts send only to stored contacts; marketing plans are Free / Pro Marketing / Enterprise, with contact caps that are not clearly published; 2026 guides suggest the Pro tier covers tens of thousands of contacts. Verify current contact limits before committing the newsletter to Broadcasts.
- Strength: first-class React Email (6.11.19) templates, Node SDK (6.42.0), webhooks for bounces/complaints, idempotency keys, good deliverability tooling. Weakness: it is a transactional-first API; list management, segmentation, A/B, and analytics are thinner than an ESP.

**Alternatives (cost for a weekly newsletter = 4-5 sends/month; monthly figures are approximate and from the cited sources or recalled list prices):**

| Service | 1k subs (~5k emails/mo) | 10k subs (~50k emails/mo) | 50k subs (~250k emails/mo) | Notes |
|---|---|---|---|---|
| Resend (Pro/Scale) | $0 (free tier) or $20 | $20 | ~$90-200 (Scale tier by volume) | API-first; Broadcasts for campaigns `[from search]` |
| Postmark | $15 (10k emails) | ~$15-60 | ~$130-170 (300k emails tier) | Best transactional deliverability; separate "broadcast" stream; no list UI `[from search: Postmark pricing summaries; recalled tiers]` |
| Brevo | $0-9 | ~$9-29 (volume-based) | ~$65-100 | Full ESP (segments, automation); priced by emails not contacts `[from search]` |
| Mailgun | $15 (10k) | $15-35 | ~$90 (Scale 100k+ ... overage) | Developer API; no campaign UI `[from search; recalled]` |
| Buttondown | $0-9 | ~$79-89 | custom (calculator; est. $250-350) | Newsletter-first, RSS-to-email, paid subs, RTL-friendly Markdown; hosted `[from search: buttondown pricing, 2026 reviews]` |
| Listmonk + Amazon SES (self-hosted) | ~$5 VPS + $0.50 SES | ~$5-12 VPS + ~$5 SES | ~$12-20 VPS + ~$25 SES | SES $0.10/1,000 emails; you own deliverability, bounce handling, DKIM, warm-up `[from search: Listmonk guides, SES price]` |
| Kit (ex-ConvertKit) | $0 (free to 10k subs) | $0 | ~$300+ | Generous free tier reported in 2026 but creator-oriented `[from search: 2026 pricing audit]` |

**Recommendation:** Resend for all transactional mail (magic links, editorial notifications, comment moderation) from day one; for the newsletter, start with Resend Broadcasts or Buttondown (editorially nicest, RSS-to-email automation) and keep the subscriber table in Supabase as the source of truth (sync via API) so you can migrate to Listmonk+SES at 50k+ if cost matters. Set up SPF, DKIM (2048-bit), DMARC (`p=quarantine` moving to `reject`), BIMI later; use a subdomain (`mail.washingtontoday.net`) for bulk mail to protect the root domain's reputation. Google/Yahoo bulk-sender rules (since Feb 2024): one-click unsubscribe (`List-Unsubscribe` + `List-Unsubscribe-Post`), < 0.3% spam rate. `[recalled]`

### B8. Social APIs: what is realistic in 2026

**LinkedIn** `[from search: learn.microsoft.com Community Management API posts-api, social-access-control, migration guide]`

- Posting as the company page uses the **Posts API** (`/rest/posts`, versioned `LinkedIn-Version: YYYYMM` header); `ugcPosts` and `shares` are legacy. Requires the **Community Management API** product via the Marketing Developer Platform: application review (approved use case, verified business email, verified organisation and website, page admin confirmation), `w_organization_social` scope, and the authenticating member must hold the `ADMINISTRATOR` or `DIRECT_SPONSORED_CONTENT_POSTER` page role. Approved apps start in a Development tier with low limits. Tokens last 60 days (refresh tokens up to 1 year with programmatic refresh). Realistic: yes, auto-posting article announcements with link preview (`article` content with `source`, `thumbnail`, `title`) works, but budget 2-4 weeks for approval and a quarterly re-verification.
- Displaying a company feed: the same API can read organisation posts; the free "embed a post" (`<iframe>` from the post's share menu) is the no-approval route for showcasing specific posts.

**X (Twitter)** `[from search: multiple 2026 pricing explainers; developer.x.com]`

- 2026 moved to **pay-per-use by default (announced February 2026)**; the old Free tier is effectively write-only or gone (a one-time $10 voucher was issued to legacy free users); legacy Basic ($200/mo) and Pro ($5,000/mo) are closed or being deprecated (Pro deprecation announced August 2026 per one source). Sources conflict; confirm at developer.x.com. Posting a few tweets per day under pay-per-use should cost single-digit dollars per month but the pricing table changes often.
- Reading timelines for a "latest from X" widget is the expensive part; prefer official **embedded timelines/tweets** (publish.twitter.com widgets, `oEmbed` at `https://publish.twitter.com/oembed?url=`), which remain free and need no API key, though they load third-party JS (use a click-to-load facade for CWV).

**Meta (Facebook Pages + Instagram)** `[from search: developers.facebook.com Instagram Platform content publishing docs (updated June 2026), changelog]`

- Instagram Content Publishing API: Business or Creator account linked to a Facebook Page (or via "Instagram Login" for business accounts); `instagram_content_publish` permission (App Review required), two-step container -> `media_publish` flow; **limit 50 API-published posts per rolling 24 h**; supports images, carousels, Reels, Stories, `is_ai_generated` label (2026), paid-partnership label, caption add-ons (Sep 2026). Images must be JPEG, publicly reachable URL, aspect ratio between 4:5 and 1.91:1; no link in posts (links only in bio/stories), so Instagram auto-posting is "image + headline" branding, not traffic.
- Facebook Pages: `pages_manage_posts` + `pages_read_engagement`, long-lived Page access tokens; posting links with previews works and is the most straightforward Meta channel. App Review and Business Verification are required for anything beyond the developer's own pages; plan 1-3 weeks.
- Displaying Instagram feeds: the Basic Display API was shut down in December 2024; use the Instagram Graph API with your own business account token (refresh every 60 days) or the official embed (`oEmbed` requires an app token: `https://graph.facebook.com/v21.0/instagram_oembed?url=...&access_token=...`).

**YouTube** `[from search: developers.google.com/youtube/v3/determine_quota_cost]`

- Data API v3: 10,000 units/day default quota (reset midnight Pacific); `search.list` costs 100 units, `videos.list`/`playlistItems.list` cost 1 unit, `videos.insert` (upload) costs 1,600. A "latest videos" widget should read `playlistItems.list` on the channel's uploads playlist (1 unit) and cache it for an hour; never use `search.list` in production. Quota extensions require a compliance audit.
- Embeds: `https://www.youtube.com/oembed?url=...&format=json` is free and keyless; `@next/third-parties` `YouTubeEmbed` renders a lite facade.

**oEmbed as the low-risk route.** For *displaying* content, official oEmbed endpoints (YouTube, X, Vimeo, TikTok `https://www.tiktok.com/oembed`, SoundCloud, Spotify; Instagram/Facebook via Graph with app token) give you provider-approved HTML with no scraping, no ToS risk and no quota beyond Instagram's. Implement a Tiptap "Embed" node that stores the URL and fetches/ caches the oEmbed HTML server-side (table `embed_cache(url, provider, html, thumbnail, fetched_at)`), rendering with a consent/click-to-load wrapper.

**Realistic auto-posting plan:** Facebook Page + LinkedIn Page via APIs (both feasible with review), X via pay-per-use (small cost), Instagram as optional image cards (no links); Telegram channel and WhatsApp Channel (Meta's WhatsApp Business API does not support Channels posting; Telegram Bot API does, free) are high-value for Arabic audiences. Queue table `social_posts(article_id, network, status, scheduled_for, response, error)` drained by a cron route; retries with backoff; per-network templates (Arabic and English separately).

### B9. AI editorial tooling

**Model IDs and prices (Anthropic first-party API, per 1M tokens)** `[recalled from the claude-api skill's model table cached 2026-11-03; cross-checked with search results from Anthropic's pricing page and 2026 press coverage]`

| Model | ID | Input | Output | Notes |
|---|---|---|---|---|
| Claude Fable 5.2 | `claude-fable-5-2` | $8 | $40 | most capable; 1M context; thinking always on; refusal fallbacks recommended |
| Claude Fable 5.1 | `claude-fable-5-1` | $10 | $50 | predecessor, still served |
| Claude Opus 5.5 | `claude-opus-5-5` | $4 | $20 | default recommendation; 20% cheaper than Opus 5; batch $2/$10; cache read $0.20 `[from search: platform.claude.com pricing; press]` |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | $2 | $10 | cache read $0.10 `[from search]` |
| Claude Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 | ($0.50/$2.50 above 100k-token prompts) `[from search]` |

Search sources date Opus 5.5 to late September 2026 and Haiku 5.5 to early October 2026 (dates conflict across outlets). Batch API is 50% off; prompt caching cuts repeated system-prompt/style-guide cost by ~90%.

**API shape to use (current, not the 2024-era shape):** `client.messages.create({ model, max_tokens, thinking: { type: 'adaptive' }, output_config: { effort: 'medium', format: { type: 'json_schema', schema } }, ... })` or `client.messages.parse()` with a Zod schema for structured outputs; assistant prefill is rejected on 4.6+ models, so use structured outputs for JSON; `temperature` is being removed in API version 2026-10-21. `[recalled from the claude-api skill]`

**Editorial use cases and model mapping:**

| Task | Model | Approx. cost per article (1,000-word article ~1.5k tokens EN, ~2.5k tokens AR) |
|---|---|---|
| Headline/dek/SEO title/meta description/social copy variants (structured output) | Haiku 5.5 or Sonnet 5.5 | < $0.01 |
| EN -> AR / AR -> EN translation draft with style guide (cached) | Opus 5.5 (quality) or Sonnet 5.5 (volume) | Opus: ~$0.08-0.15; Sonnet: ~$0.04-0.07 |
| Translation QA / back-translation check | Sonnet 5.5 | ~$0.03 |
| Summaries, key-facts box, tag suggestions, category classification, entity extraction | Haiku 5.5 | < $0.005 |
| Long-form drafting from notes/press releases | Opus 5.5 | ~$0.10-0.30 |
| Alt-text for images (vision) | Haiku 5.5 | < $0.005 |

At 30 articles/day with all of the above on Opus 5.5 for translation, AI spend is on the order of **$100-250/month**; with Sonnet for translation ~$50-120/month; Haiku-only tasks are negligible.

**Arabic translation quality approaches** `[recalled; standard practice]`

1. A cached system prompt containing the house style guide: Modern Standard Arabic (MSA) register, Gulf-neutral terminology, transliteration conventions for company and person names (keep a glossary table `glossary(term_en, term_ar, notes)` injected into the prompt), numerals policy, punctuation (Arabic comma `،`, question mark `؟`), and rules for leaving product names/tickers in Latin script inside `<bdi>`.
2. Translate structured content (Tiptap JSON node by node, preserving marks/links) rather than raw HTML, so formatting survives; ask for structured output that mirrors the node array.
3. Two-pass: draft (Sonnet/Opus) then a "senior editor" pass checking terminology against the glossary and flagging uncertain segments; store `translation_status` (`machine`, `reviewed`, `human`) and show a "translated/reviewed by" line in the byline for transparency (Google's policies on auto-generated content require that scaled machine translation has human oversight and value).
4. Human review is mandatory before publish for the Arabic edition at launch; collect editor corrections into few-shot examples.
5. Evaluate with a small gold set (20-30 article pairs) and COMET/chrF or an LLM-judge rubric before switching models.

**Duplicate / near-duplicate detection** `[from search: Voyage pricing/models; recalled: pgvector/Supabase docs]`

- `pgvector` is available in Supabase (`create extension vector`); HNSW index (`vector_cosine_ops`), `halfvec` to halve storage.
- Embeddings: **Voyage AI** `voyage-4` family (multilingual; 2048/1024/512/256 dims via Matryoshka; $0.06/1M tokens for `voyage-4`, $0.02 for `voyage-4-lite`, $0.12 for `voyage-4-large`; ~200M free tokens per model; 33% batch discount; JS SDK `voyageai` 0.6.0). Voyage's multilingual models cover Arabic; benchmark on your own EN/AR pairs since cross-lingual duplicate detection (same story in both languages) is a harder case. Alternatives: OpenAI `text-embedding-3-small/large`, Cohere `embed-v4` (strong Arabic), or Supabase's built-in `gte-small` in Edge Functions for a free, English-only baseline.
- Pipeline: on save, embed `title + dek + first 500 words` (1024 dims), store in `article_embeddings(article_id, locale, embedding)`; query top-5 cosine neighbours above 0.85-0.90 (tune) within the last 30 days and show "possible duplicate / related" in the editor; also use it for "related articles" on the public page and for cross-locale linking suggestions.
- Cost: 30 articles/day x ~1k tokens = ~1M tokens/month = ~$0.06. Negligible.

**Vercel AI SDK (`ai` 7.1.1) vs `@anthropic-ai/sdk` 1.17.0:** use the Anthropic SDK directly for server-side editorial jobs (structured outputs, batches, caching controls are first-class); use the AI SDK only if you build streaming chat-style UI in the CMS (e.g. "ask the archive"), where its React hooks help. Do not depend on both for the same feature.

### B10. Estimated monthly operating costs

Assumptions: Pro-tier plans where commercial use requires them; weekly newsletter; 30 articles/day at scale; AI translation of ~50% of articles; Cloudflare DNS (free) + registrar (at-cost, ~$11-15/yr for `.net`, `[recalled]`). Costs in USD/month, rounded. `[from search for plan prices; traffic-driven overages are estimates]`

| Line item | Launch (<10k visits/mo) | Growth (~100k visits/mo) | Scale (~1M visits/mo) |
|---|---|---|---|
| Vercel Pro (1-2 seats, usage credit, functions, edge, 1 TB transfer) | $20-40 | $40-80 (image transforms, functions above credit) | $150-400 (data transfer > 1 TB, ~3-5M function invocations, image cache) |
| Supabase Pro (+ compute, storage, PITR later) | $25 (Micro) | $40-60 (Small compute, extra storage) | $100-250 (Medium/Large compute, 500 GB-1 TB storage/egress, PITR $100 optional) |
| Resend (transactional) + newsletter | $0-20 | $20-50 (Pro, 50k emails) | $90-250 (Scale) or Listmonk+SES ~$40 |
| Domain + DNS (Cloudflare registrar, free DNS/proxy) | ~$1 | ~$1 | ~$1-20 (Cloudflare Pro if WAF/bot rules needed) |
| AI (Claude: translation, SEO copy, summaries; Voyage embeddings) | $20-60 | $80-200 | $200-500 |
| Stock photos | $0 (Unsplash free license; editorial use allowed, no attribution required but recommended) | $0-30 (Unsplash+ ~$12-16/mo) | $100-500 (Shutterstock image plans $29-99/mo; editorial/newswire photos are quote-based: Shutterstock editorial on-demand $199/image; Getty editorial subscriptions now single-seat (July 2026) but price not published; AP/Reuters wire licences are custom) `[from search]` |
| Monitoring (Sentry) | $0 (Developer: 5k errors/mo) | $26 (Team, 50k errors) | $80+ (Business) |
| Analytics | $0 (Umami self-host / Vercel Analytics included) or $9 (Plausible 10k) | $19 (Plausible 100k) | $69-100 (Plausible 1M) or Umami Cloud Pro |
| Uptime/status, misc (Better Stack free, GitHub Actions) | $0-10 | $10-20 | $20-50 |
| **Total** | **~$70-180** | **~$250-500** | **~$800-2,000** |

The big uncertainties at scale are Vercel data transfer (image-heavy pages; mitigate with Cloudflare in front of Vercel, long immutable caching, AVIF) and newsroom photo licensing, which is an editorial budget line rather than infrastructure.

Unsplash license note `[from search: unsplash.com/license, help centre]`: free license permits commercial and editorial use, no attribution required (attribution is customary and expected by Google's image guidance for trust), no compiling into a competing service, and does not cover trademarks/identifiable people for misleading use; Unsplash+ adds model/property releases and legal protection. Unsplash is fine for illustrative imagery; it is not a source of *news* photography of events/people, for which AP/Reuters/Getty editorial or own photography is required.

---

## Part C. Alternatives assessment: custom Next.js + Supabase CMS vs off-the-shelf

`[from search: dev.to 2026 comparisons (Payload vs Strapi vs Sanity), Payload docs on versions/drafts/schedulePublish/localization; recalled for Ghost, WordPress, Astro specifics]`

| Option | Pros for this project | Cons for this project |
|---|---|---|
| **Custom Next.js + Supabase** (proposed) | Full control of editorial workflow (roles, states, scheduled publish, bilingual pairing, AI tooling, social queue); one codebase; Postgres + RLS as the security model; no vendor lock-in; cheapest at scale; Arabic/RTL exactly as designed | Everything must be built: admin UI, versioning, media library, previews, audit log, permissions UI; higher initial engineering cost (admin is typically 40-50% of total effort); you own upgrades and security |
| **Payload CMS 3** (MIT, runs inside Next.js App Router, Postgres via Drizzle or Mongo) | Next-native: admin lives in `/admin` of the same Next app; config-as-code collections with field-level localization (`localized: true`), access control functions per collection/field, **versions + drafts + autosave**, **`schedulePublish`** (jobs queue), live preview, rich text (Lexical-based), media collection with sharp resizing and focal points, roles via access functions, Local API (no HTTP hop) usable from Server Components; self-hosted free; hosted "Payload Cloud" optional | Admin UI customisation is possible but opinionated; editor is Lexical (fine); RTL support in the admin panel is partial (community reports mixed; verify); Supabase Auth would be replaced by Payload's own auth (or integrated with effort); bilingual *editorial* features (translation status, pairing, AI translate) still custom; `localizeStatus` (per-locale draft status) is marked beta; Payload's Postgres adapter manages the schema, which conflicts with hand-written RLS |
| **Sanity** (hosted, GROQ, Portable Text) | Best real-time collaborative editing, structured content, strong localization plugins, visual editing with Next.js, great image pipeline | Content lives in Sanity's cloud (vendor lock-in, data residency), pricing jumps past the free tier (Growth ~$15/seat then enterprise; $99+/mo tiers cited in reviews), roles/workflows beyond basics are enterprise, Arabic RTL in Studio works but custom; a second data store next to Supabase |
| **Strapi 5** (self-hosted Node, admin React) | Mature RBAC UI, i18n plugin, draft/publish, review workflows (paid "Growth"/Enterprise), media library | Separate service to host (~$20-50/mo), REST/GraphQL hop, workflows and SSO behind paid plans, Strapi Cloud pricing climbs; admin customisation harder than Payload; RTL partial |
| **Ghost 6** | Publisher-focused: newsletters, memberships, SEO defaults, speed; Ghost(Pro) hosting | Single-language core (i18n only for themes, not per-post translation pairing), limited roles (Contributor/Author/Editor/Admin only), no custom editorial workflow, Handlebars themes or headless via Content API; AI/social/bilingual features would need a sidecar app anyway |
| **WordPress headless** (WPGraphQL + Next.js) | Enormous ecosystem, editors know it, WPML/Polylang for bilingual, Yoast/News SEO plugins, newswire plugins | Two stacks to secure and host; plugin sprawl; WPML licensing; performance and security maintenance; RTL admin exists; custom workflows via plugins (PublishPress) are clunky; Gutenberg output is HTML not structured JSON |
| **Astro** (as frontend) | Fastest static/SSR output, islands, excellent for content sites; content collections | Not a CMS; still needs Payload/Supabase behind it; React islands only where needed; the custom admin would then be a separate app (React/Next) anyway, so two frontends. Reasonable if the public site were static-first and the admin separate, but that doubles routing/i18n/SEO code |

**Recommendation.** Build the custom Next.js 16 + Supabase CMS as planned, **but** borrow Payload's proven data model (collections, versions/drafts with autosave, field-level localisation, scheduled publish via a jobs table, focal-point media) rather than inventing one, and keep the bar deliberately low for v1 admin features. Reasoning:

1. The differentiators of this product are editorial and bilingual: paired EN/AR articles with per-locale status, AI-assisted translation with human review, Arabic typography, social/newsletter automation, and Google News/Discover compliance. None of the packaged CMSs give these; all of them would need the same custom layer, while adding a second system to secure and pay for.
2. Supabase gives auth, RLS, storage, cron, webhooks and realtime from one Postgres; with Payload the Postgres schema would be owned by Payload's Drizzle adapter and RLS would be bypassed by Payload's service connection, so you lose the "database is the security boundary" property.
3. Cost at scale favours the custom stack ($800-2,000/mo at 1M visits with no per-seat CMS fees); Sanity/Strapi/Ghost(Pro) add $100-1,000+/mo at that stage.
4. The main risk, admin-UI build time, is mitigated by shadcn/ui (RTL-ready since Jan 2026), Tiptap 3, TanStack Table, and server actions; a first usable editor/workflow can be built in weeks, and Payload remains a credible fallback if the admin becomes the bottleneck (it can even be mounted inside the same Next app later).

**Decision guardrail:** if, during planning, the team decides it does *not* want to own versioning, scheduled publishing, media management and access-control UI, Payload CMS 3 inside the same Next.js app with Supabase Postgres as the database is the strongest alternative, and the public-site code (SEO, i18n, feeds, sitemaps, design system) in these notes applies unchanged.

---

## Appendix: concrete defaults to carry into the build plan

- Locale routing `/en/...`, `/ar/...`; `x-default` -> `/en`; no auto-redirect by geography.
- Article URL: `/{locale}/{category}/{slug}` with slug ending in a 6-char base36 ID; 301 table on slug change.
- Per locale: `sitemap-index.xml` -> articles (sharded), categories, authors, pages; `news-{locale}.xml` (48 h, <= 1,000); `feed.xml` + `feed.json`.
- JSON-LD graph on every page; `NewsArticle` with 3 image ratios >= 1200 px; `ProfilePage` on author pages; `Organization` with trust-policy URLs.
- `max-image-preview:large`, `max-snippet:-1`, `max-video-preview:-1` on articles; `noindex` on search/admin/preview/thin tags.
- Next 16.5 App Router, Turbopack, `cacheComponents: true`, `proxy.ts` for i18n + Supabase session refresh, Node runtime, `after()` for post-publish fan-out.
- Supabase: asymmetric JWT keys, custom access token hook with `user_role` claim, `authorize()` helper in RLS, `pg_cron` minute job for scheduled publishing, database webhook -> `/api/revalidate` -> `revalidateTag` + IndexNow + social queue; FTS with `simple` config + `normalize_arabic` + `pg_trgm`; `pgvector` with Voyage embeddings for duplicates/related.
- Fonts: Newsreader or Source Serif 4 (Latin editorial), Inter or Instrument Sans (UI), Noto Naskh Arabic variable (Arabic body), Noto Kufi Arabic or IBM Plex Sans Arabic (Arabic headlines/UI); all via Fontsource 5.3.x / `next/font/local`, subsetted.
- Consent: Plausible/Umami by default (no banner needed), GA4 and ad tags only after explicit opt-in; Consent Mode v2; consent log in Supabase.
- Email: Resend for transactional; Resend Broadcasts or Buttondown for the newsletter; subscribers table in Supabase; bulk mail on `mail.` subdomain with DMARC.
- Social: Facebook Page + LinkedIn Page via API after app review, X pay-per-use, Telegram bot; oEmbed cache for displaying content.
- AI: `claude-opus-5-5` for translation drafts, `claude-haiku-5-5` for metadata/summaries, structured outputs with Zod 4 schemas, prompt caching for the style guide; Voyage `voyage-4` embeddings in pgvector.

---

## Sources

**Google News / Publisher Center / Top Stories**
- https://support.google.com/news/publisher-center/answer/6204050 (Google News content policies)
- https://support.google.com/news/publisher-center/answer/14558956 (About our policies)
- https://support.google.com/news/publisher-center/answer/9607025 (News content across Google)
- https://support.google.com/news/publisher-center/answer/9607104 (Best practices for article pages)
- https://support.google.com/news/publisher-center/answer/15898024 (automatically generated publication pages)
- https://searchengineland.com/google-publishes-google-news-transparency-policy-for-publishers-349105
- https://developers.google.com/search/blog/2021/07/google-news-top-questions
- https://wordlift.io/blog/en/top-stories-carousel-checklist
- https://www.searchenginejournal.com/google-starts-highlighting-journalists-latest-articles/410962/
- https://searchengineland.com/google-news-optimization-boost-content-visibility-traffic-395031

**Sitemaps**
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
- https://support.google.com/news/publisher-center/answer/9607104
- https://www.holisticseo.digital/technical-seo/news-sitemap/

**Structured data / E-E-A-T**
- https://developers.google.com/search/docs/appearance/structured-data/article
- https://developers.google.com/search/docs/data-types/article (ProfilePage note for author URLs)
- https://www.searchenginejournal.com/google-updates-article-structured-data-guidelines/462334/

**hreflang / Arabic slugs / RTL**
- https://dev.to/ahmed_mahmoud360/shipping-a-bilingual-nextjs-app-in-english-and-arabic-routing-rtl-and-what-crawlers-actually-see-517i
- https://yoast.com/ask-yoast-slug-for-arabic-urls/
- https://wpml.org/documentation/customizing-wpml/urls-slugs-seo/
- https://support.google.com/webmasters/thread/16814686/effect-of-non-english-urls-on-seo-and-ranking
- https://wavect.io/blog/english-slugs-vs-localized-urls-hreflang.md
- https://www.element8.ae/blogs/arabic-ux-rtl-bilingual-seo-uae
- https://intlayer.org/blog/hreflang-guide-multilingual-seo.md
- https://ui.shadcn.com/docs/rtl and https://ui.shadcn.com/docs/changelog/2026-01-rtl
- https://www.untitledui.com/react/docs/rtl (Tailwind v4.3 logical utilities)

**Discover / images**
- https://developers.google.com/search/case-studies/large-images-case-study
- https://www.searchenginejournal.com/google-discover-large-images/361852/
- https://www.searchenginejournal.com/google-discover-large-images-2/374555/

**Core Web Vitals**
- https://web.dev/articles/defining-core-web-vitals-thresholds
- https://vercel.com/kb/guide/how-to-improve-core-web-vitals
- https://www.digitalapplied.com/blog/core-web-vitals-2026
- https://corewebvitals.io/core-web-vitals

**Consent / Qatar PDPPL**
- https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice
- https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2025/qatar
- https://www.pwc.com/m1/en/services/consulting/technology/cyber-security/navigating-data-privacy-regulations/qatar-data-protection-law.html
- https://flexyconsent.com/blog/qatar-pdppl-law-13-2016-cookie-consent-compliance-guide/
- https://consentstack.io/regulations/qa-pdppl
- https://insightplus.bakermckenzie.com/bm/data-technology/qatar-data-protection-enforcement-update

**AI search / llms.txt / Bing**
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- https://blog.google/products-and-platforms/products/search/new-controls-website-owners/
- https://searchengineland.com/google-says-normal-seo-works-for-ranking-in-ai-overviews-and-llms-txt-wont-be-used-459422
- https://www.ahrefs.com/blog/llmstxt-study/
- https://www.seroundtable.com/google-llms-txt-files-hurt-help-41512.html
- https://searchenginejournal.com/seo-pulse-ai-citation-share-ships-new-data-doubts-llms-txt/579942/
- https://www.semrush.com/blog/google-publishes-generative-ai-search-guide/

**Next.js / TypeScript / tooling**
- https://nextjs.org/blog/next-16
- https://nextjs.org/blog/next-16-3
- https://nextjs.org/blog/next-16-4
- https://nextjs.org/blog/next-16-5
- https://nextjs.org/docs/app/building-your-application/upgrading/version-16
- https://www.infoq.com/news/2026/11/nextjs-16-4-cache-components
- https://www.buildwithmatija.com/blog/next-intl-nextjs-16-proxy-fix
- https://github.com/aurorascharff/next-intl-cache-components (next-intl + cacheComponents workaround; references next-intl issue #1493)
- https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/
- https://infoq.com/news/2026/08/typescript-7-released/
- https://raw.githubusercontent.com/tailwindlabs/tailwindcss/refs/heads/main/CHANGELOG.md

**Editors**
- https://dev.to/eddyter/10-best-tiptap-alternatives-in-2026-honest-comparison-327
- https://liveblocks.io/blog/which-rich-text-editor-framework-should-you-choose-in-2025
- https://tiptap.dev/alternatives/plate-vs-tiptap
- https://velt.dev/blog/best-rich-text-editors-react-2026

**Supabase**
- https://supabase.com/docs/guides/auth/server-side/nextjs
- https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs
- https://github.com/supabase/supabase-js/issues/1597 and /issues/1702 (getClaims behaviour)
- https://github.com/orgs/supabase/discussions/29289 (asymmetric keys)
- https://supabase.com/docs/guides/database/postgres/custom-claims-and-role-based-access-control-rbac
- https://supabase.com/docs/guides/auth/auth-hooks/custom-access-token-hook
- https://supabase.com/docs/guides/auth/auth-hooks
- https://supabase.com/docs/guides/database/connecting-to-postgres/pooling-and-limits
- https://supabase.com/docs/guides/troubleshooting/supavisor-faq-YyP5tI
- https://supabase.com/blog/supabase-pgbouncer (PgBouncer deprecated in favour of Supavisor)
- https://supabase.com/pricing and https://supabase.com/docs/guides/platform/billing-on-supabase
- https://schematichq.com/blog/supabase-pricing ; https://www.activepieces.com/blog/supabase-pricing-free-tier-limits-pro-costs-egress ; https://gautamkhorana.com/blog/supabase-pricing-2026-real-app-costs/
- https://youssef-jad.github.io/posts/fuzzy-arabic-search/ ; https://wassimbj.github.io/blog/full-text-search-in-postgres ; https://dev.to/ahmet_gedik778845/postgresql-full-text-search-for-multi-script-video-metadata-4n80
- https://www.postgresql.org/docs/current/textsearch-intro.html

**Vercel**
- https://vercel.com/docs/plans/hobby ; https://vercel.com/docs/plans ; https://vercel.com/pricing
- https://vercel.com/docs/fluid-compute/pricing ; https://vercel.com/docs/functions/usage-and-pricing
- https://vercel.com/changelog/lower-pricing-with-active-cpu-pricing-for-fluid-compute
- https://vercel.com/changelog/higher-defaults-and-limits-for-vercel-functions-running-fluid-compute
- https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing ; https://vercel.com/changelog/cron-jobs-now-support-100-per-project-on-every-plan

**Email**
- https://resend.com/pricing ; https://resend.com/docs/knowledge-base/what-is-resend-pricing
- https://www.activepieces.com/blog/resend-pricing-2026-free-tier-plans-and-limits.md ; https://www.usecarly.com/blog/resend-pricing/
- https://www.brevo.com/blog/postmark-alternatives/ ; https://www.emailsoftwareinsights.com/reviews/postmark/pricing/ ; https://www.courier.com/integrations/compare/brevo-vs-postmark
- https://greg-rg-git.github.io/stackdata-store/blog/email-marketing-pricing-2026/
- https://buttondown.com/pricing ; https://frontdeskreview.com/software/newsletter-platforms/buttondown/
- https://suganthan.com/blog/newsletter-cost-at-scale/ ; https://levelup.gitconnected.com/i-pay-0-for-a-10-000-subscriber-self-hosted-email-newsletter-system-fda84d03b203

**Social APIs**
- https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api
- https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/social-access-control
- https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-api-migration-guide
- https://developer.x.com ; https://www.postproxy.dev/blog/x-api-pricing-2026/ ; https://gigazine.net/gsc_news/en/20260209-x-api-pay-per-use ; https://wearefounders.uk/post/the-x-api-price-hike-a-blow-to-indie-hackers
- https://developers.facebook.com/documentation/instagram-platform/content-publishing
- https://developers.facebook.com/documentation/instagram-platform/changelog
- https://developers.facebook.com/blog/post/2026/04/22/instagram-api-updates-for-partnerships-metrics-collaboration-and-engagement/
- https://developers.google.com/youtube/v3/determine_quota_cost ; https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits

**AI / embeddings**
- https://platform.claude.com/docs/en/about-claude/pricing
- https://www.deeplearning.ai/the-batch/claude-opus-5-5-leaps-forward ; https://www.finout.io/blog/claude-opus-5.5-pricing-2026-what-anthropics-new-flagship-actually-costs ; https://thenewstack.io/claude-opus-5-5-release/
- https://docs.voyageai.com/pricing ; https://openrouter.ai/voyageai/voyage-4 ; https://www.activepieces.com/blog/voyage-ai-pricing-models-rates-and-costs-2026

**Stock photos / monitoring / analytics**
- https://unsplash.com/license ; https://unsplash.com/plus/license ; https://help.unsplash.com/en/articles/5536150-content-partner-faq
- https://newsroom.gettyimages.com/en/getty-images/getty-images-extends-creative-and-editorial-subscriptions-to-individual-professionals
- https://www.stockphotosecrets.com/shutterstock_review ; https://ecommerceparadise.com/shutterstock-pricing
- https://sentry.io/pricing/ ; https://www.activepieces.com/blog/sentry-pricing-2026-developer-team-business-plans

**CMS alternatives**
- https://payloadcms.com/docs/versions/drafts ; https://payloadcms.com/docs/versions/overview
- https://dev.to/nayankyada/sanity-vs-strapi-vs-payload-cms-an-honest-comparison-for-2026-44li
- https://dev.to/royce_fabbd83cb268312e928/payload-cms-v3-vs-strapi-v5-for-saas-boilerplates-2026-3g0c
- https://dev.to/nayankyada/payload-cms-vs-sanity-for-nextjs-in-2026-an-honest-comparison-498
- https://www.capterra.com/compare/199501-218666/Sanity-vs-Payload-CMS
- https://www.luckymedia.dev/guides/best-headless-cms
