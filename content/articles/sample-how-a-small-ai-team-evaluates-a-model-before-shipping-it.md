---
slug: sample-how-a-small-ai-team-evaluates-a-model-before-shipping-it
locale: en
title: "How a small AI team evaluates a model before shipping it"
subtitle: "Euro AI runs 500 test cases, half of them in Arabic, against every change to its front-desk assistant, and fixes the pass mark before anyone sees a score. Here is what the process looks like, step by step."
kicker: Explainer
excerpt: "A small team cannot evaluate a model in general, only against the job it must do. Using Euro AI's front-desk assistant as the worked example, this explainer walks through the test set, the pass mark, the failure modes and the rerun that happens on every change."
kind: explainer
category: technology
tags: [sample-content, artificial-intelligence]
authors: [editorial-desk]
companies: [euro-ai]
disclosure: owned
disclosure_note: "Euro AI is part of the publisher's group."
cover: null
status: draft
published_at: 2026-12-15T08:00:00+03:00
is_featured: false
is_editors_pick: true
is_sample: true
seo_title: "How a small AI team evaluates a model before shipping it"
seo_description: "Euro AI runs 500 bilingual test cases against every change to its clinic assistant and sets the pass mark first. A step-by-step look at how a small team tests a model."
sources:
  - title: Euro AI engineering note on evaluation, December 2026
    url: https://example.com/euro-ai/notes/evaluation-method
    publisher: Euro AI
  - title: Euro AI engineering note on building test sets
    url: https://example.com/euro-ai/notes/test-sets
    publisher: Euro AI
key_facts:
  - label: Test cases in the evaluation set
    value: "500"
    source: Euro AI engineering note on evaluation, December 2026
  - label: Arabic share of the test set
    value: "50%"
    source: Euro AI engineering note on evaluation, December 2026
  - label: Pass mark set before any model is piloted
    value: "90%"
    source: Euro AI engineering note on evaluation, December 2026
review_notes: |
  SAMPLE CONTENT for demonstration only; replace with verified reporting before launch.
  The process described is plausible practice; the figures and quotations are illustrative pending the owner's real Euro AI reference material.
---
Before Euro AI's front-desk assistant was allowed near a receptionist, it had to pass 450 of 500 tests, half of them written in Arabic by people who had worked on a clinic front desk. The Doha studio has published the method it uses, and it is a useful template for any small team deciding whether a language model is ready to put in front of customers. This is how it works.

## Start with the question the model is meant to answer

A small team cannot evaluate a model in general. It can only evaluate the model against the job it is being asked to do. Euro AI's job description for its assistant fits in one sentence: draft appointment reminders and short replies for a clinic front desk, in Arabic and English, in a register a receptionist would be comfortable sending under the clinic's name. That sentence already contains the test. The drafts must be correct, they must be in the right language, and they must sound right.

Writing the question down first stops a team from measuring what is easy instead of what matters. "A model can score well on every public benchmark and still address a patient by the wrong honorific or put the Hijri date a day out," the studio's head of engineering told Washington Today. "Nothing on a leaderboard would have told us that."

## Build the test set from the real work

Euro AI's evaluation set holds about 500 cases drawn from the kinds of messages a front desk actually sends, half of them in Arabic. Each case has an input, which is the appointment record and the request, and an expected outcome written by a person who has done the job. Where several answers are acceptable, the case lists what every acceptable answer must contain and what none may contain, so that a reviewer has something concrete to check.

Half Arabic is a deliberate choice. Models trained mostly on English degrade in Arabic in ways an English-only test set never shows: formal register slipping into literal translation, numerals switching script mid-sentence, feminine forms applied to male patients. If the product is for the Gulf, the test set has to look like the Gulf. The studio's Arabic cases are checked by a reviewer who speaks Gulf Arabic, not by a translation score.

## Decide the pass mark before running anything

Euro AI set a target of 90 per cent of cases passing before any model could be piloted in a clinic, and it set the target before it saw a single result. The order matters. A team that picks the pass mark after seeing the scores will pick the mark the scores can meet.

The remaining 10 per cent is not ignored. Every failing case is read by a person and sorted into one of three bins: the model was wrong, the test was wrong, or the task was ambiguous. Only the first bin counts against the model. The second bin fixes the test set. The third bin usually means the product needs a clearer rule, such as "always use the formal form of address", and that rule then becomes a new test case.

## Test the failure modes, not just the happy path

A reminder assistant must also behave well when the input is bad. The set includes appointment records with missing names, dates in the past, two patients with the same name on the same day, and requests written in a mix of Arabic and English. The expected outcome in many of these cases is that the model declines to draft and asks the receptionist a question. A model that produces a confident, fluent message from a broken record fails the case even if the message reads well.

Roughly a fifth of the set is made up of these awkward cases, the studio said, and that is where most of the regressions it has caught were hiding.

## Run it again every time something changes

Evaluation is not a gate passed once. Euro AI reruns the full set whenever the model, the prompt, the templates or the glossary change, and keeps the score history so that a drop can be traced to one change. The run takes under an hour, cheap enough to do every time and costly enough that nobody runs it idly.

The scores for each release are published with the release notes. The first public set, released in December, put the assistant at 91 per cent overall, with Arabic two to four points behind English depending on the category.

## What a test set cannot tell you

A 500-case set is a floor, not a guarantee. It measures the mistakes the team knew to look for. The pilot clinics exist to find the rest, which is why Euro AI logs every edit a receptionist makes to a draft, and why each month's edits are read and, where they reveal a pattern, turned into new cases. The set has grown from about 300 cases to 500 since the summer.

For a small team the lesson is less about scale than about order: write the question, build the set from real work, fix the pass mark, test the broken inputs, and rerun on every change. None of it needs a large budget. All of it needs the discipline to do it before the launch date rather than after.
