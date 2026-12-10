---
slug: review-euro-ai-evaluation-toolkit
locale: en
title: "Euro AI's evaluation toolkit is the most honest piece of AI software we have used this year"
subtitle: "Built to stop the studio shipping a model it had not tested, the toolkit is now sold to other small teams. It is unglamorous, opinionated and very hard to cheat."
kicker: Review
excerpt: "Euro AI's evaluation toolkit locks the pass mark before you see a score, treats Arabic test cases as first-class, keeps a history of every run, and never lets your test data leave your servers. It is command-line first and needs people who can write good cases. We think that is the point."
kind: review
category: artificial-intelligence
tags: [sample-content, artificial-intelligence, reviews]
authors: [editorial-desk]
companies: [euro-ai]
disclosure: owned
disclosure_note: "Euro AI is part of the publisher's group. The reviewer used the product for two weeks; the company had no say in the verdict."
cover: null
status: draft
published_at: 2026-12-01T09:10:00+03:00
is_featured: false
is_editors_pick: false
is_sample: true
review_score: 8.8
review_verdict: "An opinionated test harness for small AI teams that makes the pass mark a commitment, not an afterthought."
review_pros:
  - "Locks the pass mark before results are visible"
  - "Arabic test cases and reviewer notes are first-class"
  - "Score history per change makes regressions traceable"
  - "Self-hosted; test data never leaves your servers"
  - "Free tier for up to 100 cases"
review_cons:
  - "Command-line first; the web view is read-only"
  - "Useless without people who can write good test cases"
  - "No hosted option for teams without an operations engineer"
seo_title: "Review: Euro AI evaluation toolkit for small AI teams"
seo_description: "Euro AI's self-hosted evaluation toolkit locks the pass mark before you see a score and treats Arabic cases as first-class. Hard to cheat. Score: 8.8."
sources:
  - title: Euro AI evaluation toolkit documentation
    url: https://example.com/euro-ai/docs/evaluation-toolkit
    publisher: Euro AI
  - title: Euro AI engineering note on evaluation, December 2026
    url: https://example.com/euro-ai/notes/evaluation-method
    publisher: Euro AI
key_facts:
  - label: Price
    value: "Free up to 100 cases; QAR 2,000 a month per team above that"
    source: Euro AI evaluation toolkit documentation
  - label: Languages with first-class support
    value: Arabic and English
    source: Reviewer's testing
  - label: Setup time in our test
    value: About 90 minutes, self-hosted
    source: Reviewer's testing
  - label: Cases in our test set
    value: "240"
    source: Reviewer's testing
review_notes: |
  SAMPLE CONTENT for demonstration only; replace with verified reporting before launch.
  The review, score and test figures are illustrative pending the owner's real Euro AI reference material; a real review must be based on an actual trial.
---
There is a moment in Euro AI's evaluation toolkit that every AI team should be made to sit through. Before you can run a test set for the first time, the tool asks you for the pass mark. You type a number. It writes the number to the run's record, signs it with a timestamp, and only then shows you the results. If the model scores 86 and you wrote 90, there is no quiet way to change your mind. You can start a new run with a new mark, but the old one stays in the history with its verdict: failed. That one decision is the toolkit's whole philosophy.

## What it is

The toolkit is the test harness Euro AI built for itself before shipping its clinic assistant, now packaged and sold to other small teams. It takes a set of test cases, each with an input, an expected outcome and the things every acceptable answer must and must not contain; runs them against a model or a prompt or a whole pipeline; grades the results, first automatically and then, where you choose, by a human reviewer; and keeps every run forever, so that a score today can be compared with a score before last Tuesday's prompt change.

It is self-hosted, command-line first, and runs anywhere a container runs. There is a web view, but it only reads. Everything that changes state happens in the terminal or in version-controlled files, which is exactly what an engineer wants and exactly what a product manager will complain about.

## Setting it up

Setup took us about 90 minutes, most of it the ordinary work of getting a container talking to a model provider. The documentation is terse and correct. The first thing it has you do is write three test cases by hand, in a plain text format, and run them, which is a better introduction than any tutorial. Our test set grew to 240 cases over the fortnight, a third of them Arabic, built from a customer-support task unrelated to clinics.

Teams without an operations engineer will struggle, because there is no hosted version. Euro AI says that is deliberate for now: the point of the tool is that test data, which often contains real customer messages, never leaves the team's servers. It is defensible, and it will cost the company customers.

## In daily use

The daily rhythm is simple. Change something, run the set, read the diff. The toolkit shows which cases changed verdict since the last run, not just the headline score, so a change that raised the overall figure while breaking six Arabic cases is visible at a glance. We caught two regressions this way that a headline score would have hidden entirely.

Failing cases are sorted into the three bins Euro AI's own process uses: the model was wrong, the test was wrong, or the task was ambiguous. Only the first counts against the model. A person does the sorting, with a one-line note required for each, and the notes accumulate into a running account of what the team learned the model could not do.

The human review loop is where the tool is kindest. A reviewer gets a queue, sees the input, the expected outcome and the model's answer, marks pass or fail and writes a note. It is unflashy and it works on a phone, which the rest of the tool does not.

## Arabic and English

Most evaluation tools treat non-English as a tag on a case. Here Arabic is structural. Right-to-left text displays correctly in the reviewer queue and the diff view. The automatic grader normalises Arabic-Indic and Western numerals before comparing, so a correct answer in the "wrong" digit script is not marked a failure. Reviewer notes can be in either language, and the summary report breaks every score down by language by default, which is how we noticed our own set's Arabic cases were two points behind before we went looking.

English is handled with the same care. There is nothing to say about it, which is the compliment.

## Pricing and who it is for

The toolkit is free for teams with up to 100 cases, which is enough to try the method properly, and QAR 2,000 a month per team beyond that, with no per-run or per-case charge. For a team of four or five engineers that is a rounding error against their salaries and a fraction of what they are already paying model providers.

It is for small teams shipping language models to customers who want a discipline rather than a dashboard, and who have at least one person willing to write test cases carefully in the language their customers use. It is not for teams that want a hosted service, a pretty graph for a board deck, or a tool that will tell them their model is fine.

## Verdict

The evaluation toolkit is not glamorous and does not try to be. It is a set of good habits turned into software, with a lock on the one habit teams most often break. It needs people who can write test cases and an engineer who can run a container, and it offers nothing to anyone who wants reassurance rather than evidence. For the teams it is built for, it is the best thing of its kind we have used this year.
