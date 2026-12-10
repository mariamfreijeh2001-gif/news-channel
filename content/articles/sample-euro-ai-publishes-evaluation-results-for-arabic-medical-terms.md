---
slug: sample-euro-ai-publishes-evaluation-results-for-arabic-medical-terms
locale: en
title: "Euro AI publishes evaluation results for Arabic medical terms, misses included"
subtitle: "The studio's front-desk assistant scored 91 per cent on a 500-case bilingual test set, with Arabic two points behind English. The company has published the failure categories as well as the headline."
kicker: Artificial Intelligence
excerpt: "Euro AI has published the first evaluation results for its clinic assistant: 91 per cent overall on 500 cases, 92 per cent in English and 90 per cent in Arabic. Fasting instructions and feminine forms account for most Arabic failures. The test set will be released under licence in 2027."
kind: news
category: artificial-intelligence
tags: [sample-content, artificial-intelligence]
authors: [editorial-desk]
companies: [euro-ai]
disclosure: owned
disclosure_note: "Euro AI is part of the publisher's group."
cover: null
status: draft
published_at: 2026-12-23T08:00:00+03:00
is_featured: false
is_editors_pick: false
is_sample: true
seo_title: "Euro AI publishes Arabic medical-term evaluation results"
seo_description: "Euro AI's clinic assistant scored 91% on a 500-case bilingual test set, Arabic two points behind English, with failure categories published."
sources:
  - title: Euro AI evaluation report, release 1.2, December 2026
    url: https://example.com/euro-ai/evaluations/2026-12-release-1-2
    publisher: Euro AI
  - title: Euro AI engineering note on building test sets
    url: https://example.com/euro-ai/notes/test-sets
    publisher: Euro AI
key_facts:
  - label: Overall pass rate, 500 cases
    value: "91%"
    source: Euro AI evaluation report, release 1.2
  - label: Arabic pass rate
    value: "90%"
    source: Euro AI evaluation report, release 1.2
  - label: English pass rate
    value: "92%"
    source: Euro AI evaluation report, release 1.2
review_notes: |
  SAMPLE CONTENT for demonstration only; replace with verified reporting before launch.
  All scores, categories and quotations are illustrative pending the owner's real Euro AI reference material.
---
DOHA, 23 December 2026. Euro AI has published the first public evaluation results for its clinic front-desk assistant, and has included the categories in which the product fails alongside the figure in which it passes. The assistant scored 91 per cent on the studio's 500-case bilingual test set, the company said on 23 December: 92 per cent on the English cases and 90 per cent on the Arabic ones.

The report, attached to the release notes for version 1.2 of the assistant, is the first time the Doha studio has published scores rather than describing its method. It breaks the 45 failing cases down by language and by type, and names the two categories that account for most of the Arabic misses: instructions to patients about fasting before blood tests, and feminine grammatical forms where a patient's record does not state a gender.

"We said we would publish the scores with every release, and the first one is never flattering," a Euro AI product manager told Washington Today. "Ninety-one is above the mark we set ourselves before we started, which was 90. It is not a number anyone here is celebrating."

Euro AI is part of PETIC Holding, which owns this publication.

## What the test set contains

The set holds 500 cases, half in Arabic and half in English, each built from the kind of message a clinic front desk sends: a reminder for a first visit, a follow-up, a laboratory result, a vaccination, a rescheduling, or a reply to a question about opening hours, a doctor's availability or documents to bring. Each case has an input, an expected outcome written by someone who has done the job, and a list of what every acceptable answer must and must not contain.

About 200 of the cases turn on medical and administrative terms, the report says, drawn from the glossary the assistant ships with: the names of common tests and vaccinations, instructions that must be given before them, and the words clinics in Doha actually use for appointment, follow-up and referral, which are not always the dictionary words. Roughly a fifth of the set is made up of deliberately broken inputs, where the correct answer is for the assistant to decline and ask a question.

## Where it failed

Of the 45 failures, 25 were in Arabic and 20 in English. In Arabic, nine concerned fasting instructions, where the model shortened a polite, multi-clause instruction into something terser than the clinic wanted; seven concerned feminine forms, where the model guessed a gender from a name instead of asking; four were honorifics; and three were dates where the Hijri equivalent was a day out. In English, most failures were replies about a doctor's availability that were more definite than the record justified.

Euro AI said the fasting failures will be addressed with templates in the next release, and that the feminine-form failures will not be fixed by better guessing. "If the record does not say, the assistant should ask. We would rather lose those seven points than have it address a patient wrongly," the product manager said. The report compares the results with the previous internal release, which scored 86 per cent, and attributes most of the gain to glossary changes made with the pilot clinics.

## What Washington Today checked

Euro AI published the 45 failing cases in full, with the model's answer and the reviewer's note on each. Washington Today read all 45 and a sample of 50 passing cases. The failures are described accurately in the report, and the reviewer notes are specific. The passing cases we read passed on the criteria stated. We have not run the set ourselves, and the 455 passing cases are otherwise the company's account.

## Context

Public benchmarks for Arabic language models exist, but most test general ability rather than a specific job, and few are built around Gulf usage. Small companies publishing their own task-specific evaluation results, with failures itemised, remain unusual in the region and elsewhere. Euro AI's report is modest in scale, but it sets a standard the studio will now be held to with each release.

## What happens next

Euro AI said the test set, with patient details synthetic, will be released under a licence to other teams in the third quarter of 2027, for use with the evaluation toolkit the studio already sells. The next scores are due with the January release, together with the clinic-by-clinic unedited-draft rates from the pilot. Washington Today will compare them with this month's figures when they appear.
