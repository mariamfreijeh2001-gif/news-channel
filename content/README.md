# Content folder

Everything the publication launches with lives here as plain files, so it can be
reviewed in pull requests, translated, and loaded into the database.

```
content/
  categories.yaml        the eleven editorial sections
  authors/*.yaml         bylines (staff desk + approved contributors)
  companies/*.yaml       company, product and project profiles (directory)
  articles/*.md          article drafts: YAML front matter + Markdown body
  pages/*.md             About, standards, corrections policy, privacy, terms…
  reviews.yaml           verified testimonials/letters (currently three SAMPLE entries; replace before launch)
  newsletters/*.md       newsletter editions
  templates/*.md         announcement / interview / case-study templates
  generated/             output of `npm run content:build` (git-tracked for previews)
```

`npm run content:build` validates every file with Zod, renders Markdown to
sanitised HTML, writes `content/generated/content.json` (read by the site when
`CONTENT_SOURCE=seed`) and `supabase/seed.sql` (loaded into Supabase).

## Article front matter

```yaml
---
slug: how-ai-is-transforming-healthcare          # URL slug; stable; lower-case
locale: en                                        # en | ar
translation_of: how-ai-is-transforming-healthcare # (ar only) slug of the English original
title: How Artificial Intelligence Is Transforming the Future of Healthcare
subtitle: One or two sentences of dek.
kicker: Analysis                                  # short label shown above the headline
excerpt: 25–40 words used in lists, feeds and meta description.
kind: analysis       # news|feature|analysis|explainer|interview|opinion|company_news|customer_story|product_update|event|review
category: healthcare-technology                   # slug from categories.yaml
tags: [artificial-intelligence, electronic-medical-records]
authors: [editorial-desk]                         # author slugs
companies: [clinic-manager]                       # company slugs mentioned (optional)
disclosure: owned          # none|owned|sponsored|affiliate|partner  (owned = publisher's own company involved)
disclosure_note: Optional extra sentence.
cover:
  src: /images/articles/example.jpg               # path under public/ or absolute URL
  alt: Descriptive alt text
  caption: What the picture shows.
  credit: Who made it
  license: Company asset | Unsplash License | CC BY 4.0 | …
status: draft          # draft | in_review | published   (seed import respects this)
published_at: 2026-12-10T08:00:00+03:00
is_featured: false
is_editors_pick: false
seo_title: Optional override (≤ 60 chars)
seo_description: Optional override (≤ 155 chars)
sources:
  - title: WHO Global Strategy on Digital Health 2020–2025
    url: https://www.who.int/…
    publisher: World Health Organization
key_facts:                                        # rendered as a stats block
  - label: Tables with row-level security in Clinic Manager
    value: "166 of 167"
    source: Clinic Manager architecture document, 2026-08-30
is_sample: false                                  # true marks demonstration content; the site shows a "Sample article" notice
review_score: 8.2                                 # kind: review only; number 0–10 with one decimal
review_verdict: One-line verdict under 140 characters.   # kind: review only
review_pros: [Short strength, Another strength]   # kind: review only; 3–5 short strings
review_cons: [Short weakness, Another weakness]   # kind: review only; 2–4 short strings
review_notes: |                                   # internal; NOT published
  What the editor must verify before publication.
---
Body in Markdown. Use ## headings, > pull quotes, and standard links.
```

## Rules that the build enforces

* Every article has at least one source unless `kind` is `opinion`.
* `disclosure` must be `owned` when any listed company has `is_affiliated: true`.
* Slugs are unique per locale; an `ar` article must name its `translation_of`.
* Covers need `alt` and `credit`.
* `status: published` is only honoured when the seed is built with `--publish`;
  otherwise every article is imported as `draft` for editorial review.
* Only `kind: review` may carry `review_score`, `review_verdict`, `review_pros` and `review_cons`.
* Sample (demonstration) content carries `is_sample: true`, the tag `sample-content` and a
  `review_notes` line "SAMPLE CONTENT for demonstration only; replace with verified reporting
  before launch." The body reads as normal newsroom copy; the `is_sample` flag, not the prose,
  tells the reader it is a sample. Every sample item is listed in `EDITORIAL-PLAN.md`.
