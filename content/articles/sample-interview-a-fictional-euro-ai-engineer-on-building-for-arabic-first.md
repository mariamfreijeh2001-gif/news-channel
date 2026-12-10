---
slug: sample-interview-a-fictional-euro-ai-engineer-on-building-for-arabic-first
locale: en
title: "'Write the Arabic test cases first': a Euro AI engineer on building for Arabic before English"
subtitle: "The lead engineer for Arabic at the Doha studio explains why 'bilingual' usually means English with Arabic bolted on, what breaks when it does, and what it costs to turn the order round."
kicker: Interview
excerpt: "Euro AI's lead engineer for Arabic talks to Washington Today about building language assistants for Arabic before English: the numerals that switch script mid-sentence, the honorifics models forget, the 200-term glossary, and why the harder language should set the standard."
kind: interview
category: interviews
tags: [sample-content, artificial-intelligence]
authors: [editorial-desk]
companies: [euro-ai]
disclosure: owned
disclosure_note: "Euro AI is part of the publisher's group."
cover: null
status: draft
published_at: 2026-11-27T07:30:00+03:00
is_featured: false
is_editors_pick: false
is_sample: true
seo_title: "A Euro AI engineer on building for Arabic before English"
seo_description: "Euro AI's lead engineer for Arabic on why bilingual usually means English first, what breaks when Arabic is an afterthought, and how the studio tests for it."
sources:
  - title: Washington Today interview transcript, Doha, 24 November 2026
    url: https://example.com/washington-today/interviews/euro-ai-arabic-first
    publisher: Washington Today
  - title: Euro AI engineering note on Arabic handling
    url: https://example.com/euro-ai/notes/arabic-first
    publisher: Euro AI
key_facts:
  - label: Arabic share of the evaluation set
    value: "50%"
    source: Euro AI engineering note on Arabic handling
  - label: Terms in the clinic glossary
    value: "About 200"
    source: Euro AI engineering note on Arabic handling
  - label: People on the Arabic language team
    value: "4 of 9"
    source: Euro AI company statement, 19 November 2026
review_notes: |
  SAMPLE CONTENT for demonstration only; replace with verified reporting before launch.
  The interviewee is identified by role only and the answers are illustrative; a real interview must be conducted, recorded and attributed on the record before publication.
---
Euro AI, the applied-AI studio in PETIC Holding, has built its clinic assistant with Arabic as the first language and English as the second, the reverse of how most software in the region is made. Washington Today spoke to the studio's lead engineer for Arabic at its office in Doha on 18 December. At the company's request the engineer is identified by role rather than by name; Euro AI said it prefers the studio, not individuals, to speak for its products. The conversation has been edited for length and clarity.

**Washington Today: Why do you describe the studio's work as "Arabic first" rather than "bilingual"?**

Because bilingual, in practice, usually means English with Arabic added at the end. You build the product in English, you test it in English, and then you translate the strings and hope. We decided to turn that round. The first test cases we wrote were Arabic. The first templates were Arabic. English was the second language we supported, and it turned out to be the easier one, because the models we use are strongest in English anyway.

**What breaks when Arabic is an afterthought?**

Small things that matter a great deal to the person reading the message. Numerals switching between Arabic-Indic and Western digits in one sentence. The formal form of address dropped because the model learned from chat logs. A female patient addressed in the masculine. A date given in the Gregorian calendar with no Hijri equivalent in a clinic where half the patients think in Hijri. None of these is a crash. All of them make a receptionist delete the draft and write it herself, which means the product has failed.

**How do you test for them?**

Half of our evaluation set of 500 cases is Arabic, and every Arabic case is checked by someone who speaks Gulf Arabic, not by a translation score. We also keep a glossary of about 200 terms where the clinic's preferred word is not the dictionary word. "Appointment" has three common renderings in Doha clinics and the receptionists have strong opinions about which one is theirs. The glossary is the clinic's, not ours; they can change it, and the assistant follows.

**Your first public results put Arabic two to four points behind English. Does that gap bother you?**

It would bother me more if we were hiding it. The gap is concentrated in two places: fasting instructions before blood tests, where the polite Arabic phrasing is longer and the model tends to shorten it, and feminine forms when the patient's record does not state a gender. We can fix the first with templates. The second we have decided not to fix by guessing. If the record does not say, the assistant asks the receptionist. That costs us a point on the score and I think it is the right point to lose.

**Does Arabic first cost you anything on the English side?**

Less than you would think. A model that has been constrained to be careful about register and forms of address in Arabic tends to be careful in English as well. The one real cost is time. Writing good Arabic test cases is slower, because fewer people can do it well and they are in demand. We hired four people for the language team out of a studio of nine, which tells you where we think the difficulty is.

**The studio has said it will support Gulf dialect drafts next year. How hard is that?**

Harder than it sounds and easier than people fear. The grammar is not the problem; the models can produce something that reads as Gulf Arabic. The problem is that each clinic has its own sense of how informal it is willing to be with a patient. So dialect support will not be a switch. It will be a set of examples each clinic approves, and the assistant will stay within them.

**What would you tell a small team starting the same way?**

Write the test set before you pick the model. Decide what good looks like in the harder language first. Put a native speaker in the review loop from the first week, not the last. And get the people who will send the messages to read the drafts early, before you have fallen in love with the output.

**What would make you say the approach had failed?**

If the receptionists stopped reading the drafts. Our whole design assumes a person approves every message. If the rate of unedited drafts went to 99 per cent, I would not celebrate; I would go and check whether anyone was still looking.

Euro AI said it will publish its January pilot results, including the Arabic and English figures separately, alongside its release notes.
