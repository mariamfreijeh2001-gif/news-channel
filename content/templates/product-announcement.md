---
# ============================================================================
# TEMPLATE: product announcement / product update (owned company)
# Copy this file to content/articles/<slug>.md, replace every <placeholder>,
# then DELETE this comment block. Lines starting with "#" are instructions.
#
# WHEN TO USE
#   A release, new feature, pricing change, pilot start, roadmap milestone or
#   partnership of a company or product the publisher group owns (Clinic
#   Manager, PETIC companies…). kind: product_update for a
#   release or feature; kind: company_news for a milestone, pricing, roadmap,
#   hire or partnership. Category is ALWAYS company-news (it is hidden from
#   the home page, excluded from Most-read and from lead slots).
#
# DISCLOSURE RULE (non-negotiable)
#   disclosure: owned  AND  disclosure_note set. The site renders the
#   disclosure box above the body. Repeat the ownership sentence in the
#   closing "Disclosure" section of the body. Never write it as a footnote.
#
# WHAT MUST BE VERIFIED BEFORE "in_review" -> "approved"
#   1. Every figure matches docs/study/02-company-and-product-inventory.md
#      (or a dated owner document named in review_notes). Quote it exactly.
#   2. Status words are accurate: "merged", "available to pilot clinics",
#      "planned", "in development". Nothing is "launched" unless a real
#      customer can use it today (see inventory §8.9).
#   3. Pricing: only figures the owner has approved for publication
#      (Clinic Manager tiers are approved for its website). Otherwise write
#      "pricing on request".
#   4. Product name is the one the owner currently uses (names "may change",
#      inventory §7.3). Legal entity name only if confirmed.
#   5. Screenshots show the fictional demo clinic; the caption must say so.
#      No file whose name says "live"; no patient-like data.
#   6. Any quote is from a named, real person who approved the wording in
#      writing (email or signed form). No invented quotes.
#   7. At least one external source (regulator, standard, competitor
#      pricing page, market report) so the piece has context, not just claims.
#
# STRUCTURE OF THE BODY (keep the order; 300-500 words for product_update,
# up to 700 for company_news)
#   What        - the concrete change, in the first sentence.
#   When        - date it shipped / ships; environment (pilot, demo, GA).
#   Who it is for - the user role (front desk, dentist, clinic owner, CFO).
#   What changes - the before/after for that user, in plain words.
#   What it costs - price, tier, or "included"; or "pricing on request".
#   What's next  - the next dated milestone, or "the company has not said".
#   Disclosure   - one paragraph, see below.
#
# FRONT MATTER FIELD GUIDE
#   slug           lower-case, hyphens, company name first, stable forever
#   title          news headline: states what happened (no adjectives)
#   subtitle       who it is for + so what; never repeats the title
#   kicker         "Product update" or "Company news"
#   excerpt        25-40 words, written for search results and the newsletter
#   tags           existing tags only; check content/articles for spelling
#   companies      slugs from content/companies/*.yaml; build fails if a
#                  company is is_affiliated: true and disclosure != owned
#   cover          company screenshot with credit + license: Company asset;
#                  or cover: null for a typographic cover
#   key_facts      2-4 numbers, each with a source line
#   sources        at least one; prefer the owner document + one external
#   review_notes   internal; list the facts the editor still has to confirm
# ============================================================================
slug: <company>-<what-changed>
locale: en
title: <Company> <verb in past or present tense> <the concrete thing>
subtitle: <Who it is for and why it matters, one sentence.>
kicker: <Product update | Company news>
excerpt: <25-40 words. What shipped, for whom, and the one fact a reader would repeat.>
kind: <product_update | company_news>
category: company-news
tags: [<tag-1>, <tag-2>]
authors: [editorial-desk]
companies: [<company-slug>]
disclosure: owned
disclosure_note: <Company> is owned by the group that owns Washington Today. This report was written by the editorial desk, which reviewed the release notes and the product; <Company> did not approve or edit the text.
cover:
  src: /images/companies/<company>/<file>.webp
  alt: <What the screen shows, for a reader who cannot see it.>
  caption: <What the picture shows. If a demo: "shown with the fictional demonstration clinic".>
  credit: <Clinic Manager | [Product] | …>
  license: Company asset
status: draft
published_at: <YYYY-MM-DDT08:00:00+03:00>
is_featured: false
is_editors_pick: false
seo_title: <≤ 60 chars, optional>
seo_description: <≤ 155 chars, optional>
sources:
  - title: <Release notes / changelog / roadmap document title and date>
    url: <URL or repository path>
    publisher: <Company>
  - title: <External context: regulation, standard, market report>
    url: <https://…>
    publisher: <Publisher>
key_facts:
  - label: <e.g. Tests in the codebase>
    value: "<e.g. about 5,400>"
    source: <e.g. Clinic Manager architecture document, 2026-08-30>
review_notes: |
  Confirm with the owner: exact release date, environment (pilot/demo/GA),
  product name still current, pricing permission, screenshot is demo data.
  Quote approvals: <name, date, channel>.
---
<WHAT. One sentence: the company and the concrete change. Example shape:
"[Product] has added a public online booking page and automatic WhatsApp
confirmation replies, merged into the product on <date>.">

<WHEN. Date and environment. Say plainly if no real clinic uses it yet.>

## Who it is for

<The user role, and the task they do today without this. Two or three sentences.>

## What changes

<Before/after for that user, in plain words. No feature list; one worked
example. Define jargon (EMR, RLS) on first use.>

## What it costs

<Tier or price in QAR/USD if approved for publication; otherwise "Pricing is
on request" or "included in all tiers". Say if it is free during the pilot.>

## What's next

<The next dated milestone from the roadmap, or: "The company has not said
when…". End on what remains unknown.>

## Disclosure

<Company> is owned by <group>, which also owns Washington Today. This article
was reported by the editorial desk from the company's release notes and a
demonstration of the product; the company did not approve or edit it. Stories
about group companies appear only in Company News and are excluded from our
most-read lists and lead slots. Our full policy: /standards.
