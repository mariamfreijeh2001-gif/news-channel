---
# ============================================================================
# TEMPLATE: customer success story (kind: customer_story)
# Copy to content/articles/<slug>.md, fill placeholders, DELETE this block.
#
# WHAT IT IS
#   A reported account of one organisation adopting a product, usually a
#   group product (then disclosure: owned, category: company-news) but the
#   same rules apply to any vendor. It is NOT marketing copy: the customer
#   is the subject, the product is a supporting character, and the "What did
#   not work" section is mandatory. If the customer will not allow that
#   section, we do not publish the story.
#
# EVIDENCE REQUIREMENTS (no exceptions; the editor checks each item)
#   1. Before/after metrics: each metric has (a) a baseline value with the
#      period it covers, (b) an after value with its period, (c) the source
#      (report export, invoice, screenshot with patient data redacted,
#      vendor analytics with the customer's permission), (d) who measured it.
#      Minimum 2 metrics. Write "according to the clinic" if we did not see
#      the source document; cut the metric if nobody can show anything.
#   2. Period: at least 8 weeks of use after go-live. Shorter = "early
#      results" in the headline and dek, and no percentage claims.
#   3. Customer sign-off: named decision-maker signs the consent form
#      (content/templates/letter-of-appreciation-request.md, Part 2) covering
#      the company name, the metrics quoted, the quotes, photos/screens, EN+AR,
#      newsletter and social use. Sign-off on the FINAL text of their quotes
#      and metrics; they do not edit our framing.
#   4. Two voices minimum: the decision-maker plus one daily user (front desk,
#      nurse, dentist, accountant). Not two executives.
#   5. Vendor voice: at most one quote, placed after the customer's, and only
#      if it adds a fact (e.g. what was changed in the product because of
#      this customer).
#   6. Screens: demo data or the customer's own screens with every patient
#      field redacted and the customer's written approval of the exact image.
#   7. Patients: never named, never identifiable, never quoted.
#   8. Money: price paid is published only with the customer's and vendor's
#      consent; otherwise "the clinic pays a monthly fee it did not disclose".
#   9. Comparison claims about the previous vendor are attributed, not stated.
#  10. Consent, source files and sign-off stored in the restricted editorial
#      archive; retention 3 years after publication.
#
# STRUCTURE (1,100-1,600 words; keep the headings)
#   Lede         - a person, a screen, a number.
#   Context      - who the customer is; size; location; what they ran before.
#   The problem  - concrete, with the cost in time or money.
#   The decision - alternatives considered, who decided, why, on what budget.
#   Implementation - timeline (dates), migration, training, what broke.
#   Results      - the metrics table; each row sourced.
#   What did not work - mandatory; the customer's own words.
#   What's next  - the next thing they will change; what they are waiting for.
#   Disclosure   - the block below, verbatim, adjusted.
#
# FRONT MATTER NOTES
#   slug: <customer-or-anonymised>-<product>-<theme>
#   title: states the outcome plainly ("cut end-of-day reconciliation from
#          two hours to twenty minutes"), with the customer's name if consented
#   excerpt: who, what changed, the headline metric with its period
#   key_facts: the 2-4 metrics, each with a source line
#   disclosure: owned when the vendor is a group company
# ============================================================================
slug: <customer>-<product>-<theme>
locale: en
title: <How <Customer> <concrete outcome> with <Product>>  # or anonymised: "A three-branch clinic in Lebanon…"
subtitle: <Size and place of the customer, the period measured, and the one number that matters.>
kicker: Customer story
excerpt: <25-40 words: customer, before, after, period, with "according to the clinic" if unverified.>
kind: customer_story
category: <company-news if a group product; otherwise the beat category>
tags: [<tag-1>, <tag-2>]
authors: [<author-slug>]
companies: [<product-slug>]
disclosure: <owned | none>
disclosure_note: <Product> is owned by the group that owns Washington Today. <Customer> received no payment or discount for taking part, reviewed its own quotes and figures, and did not edit the rest of the article.
cover:
  src: /images/articles/<slug>.jpg
  alt: <What is in the picture.>
  caption: <Place, month year. If a screen: "patient details redacted".>
  credit: <Photographer or "Supplied by <Customer>">
  license: <Commissioned (licence on file) | Supplied with written permission>
status: draft
published_at: <YYYY-MM-DDT08:00:00+03:00>
is_featured: false
is_editors_pick: false
sources:
  - title: <Customer report export / invoice sample, <date>, on file>
    url: <"on file (restricted)">
    publisher: <Customer>
  - title: <External context: regulation, benchmark, market study>
    url: <https://…>
    publisher: <Publisher>
key_facts:
  - label: <e.g. End-of-day reconciliation>
    value: "<from 120 min to 20 min>"
    source: <Clinic finance log, Sep-Nov 2026, seen by the editor>
  - label: <e.g. Missed appointments>
    value: "<from 14% to 9% of booked visits>"
    source: <according to the clinic; vendor report, Oct-Nov 2026>
review_notes: |
  Go-live: <date>. Measurement window: <from>-<to> (<n> weeks).
  Metrics seen by editor: <list with document names>. Not seen: <list> (attributed).
  Sign-off form: returned <date>, signed by <name, title>. Quote review: <dates>.
  Daily-user interview: <name/role, date>. Vendor quote: <name, date, approved wording>.
  Screens: <demo | customer, redacted, approved <date>>.
---
<LEDE: a person, a screen, a number, on a specific day.>

## Context

<Who the customer is: branches, staff, patients per day (attributed), city,
what they ran before and roughly what it cost.>

## The problem

<Concrete failure modes with their cost in hours or money. One anecdote.>

## The decision

<Alternatives considered (named only if verifiable), who decided, why, budget,
contract term. Why this vendor, in the customer's words.>

## Implementation

<Dated timeline: contract, data migration, training, go-live. What broke and
how long it took to fix. Who did the work.>

## Results

| Measure | Before (period) | After (period) | Source |
|---|---|---|---|
| <metric> | <value> (<dates>) | <value> (<dates>) | <document / "according to the clinic"> |
| <metric> | <value> | <value> | <source> |

<One paragraph interpreting the table honestly: what else changed in the
period that could explain the numbers (seasonality, new staff, price change).>

## What did not work

<Mandatory. The customer's words on what failed, what is still manual, what
the vendor has not delivered, what they would do differently.>

## What's next

<The next change they plan; what they are waiting on from the vendor; the
date, if there is one.>

## Disclosure

<Product> is owned by <group>, which also owns Washington Today. <Customer>
received no payment or discount for taking part in this story. It reviewed
and approved its own quotes, figures and images, and did not edit the rest of
the text. The editorial desk saw the documents listed in the Results table
unless marked "according to the clinic". Group-company stories appear only in
Company News and are excluded from our most-read lists and lead slots. Policy: /standards.
