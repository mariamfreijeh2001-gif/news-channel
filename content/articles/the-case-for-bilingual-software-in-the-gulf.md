---
slug: the-case-for-bilingual-software-in-the-gulf
locale: en
title: The case for bilingual software in the Gulf
subtitle: Arabic is used daily by more than 400 million people and appears on well under one per cent of websites. Two products from one group show how differently "bilingual" can be interpreted, and where the law leaves no choice.
kicker: Analysis
excerpt: Qatar's consumer law requires Arabic on every invoice, yet most business software in the Gulf is English-first. An analysis of what bilingual really demands, using two products built for Doha.
kind: analysis
category: innovation
tags: [arabic, rtl, bilingual-software, gulf]
authors: [editorial-desk]
companies: [la-edel, clinic-manager]
disclosure: owned
disclosure_note: LA EDEL and Clinic Manager are built by the publisher's group, which owns this publication.
cover: null
status: draft
published_at: 2026-12-24T08:00:00+03:00
is_featured: false
is_editors_pick: false
seo_title: The case for bilingual software in the Gulf
seo_description: "Why Arabic-English software is harder than translation, what Qatar's consumer law requires on invoices, and how two products built for Doha handled it."
sources:
  - title: World Arabic Language Day, 18 December
    url: https://www.un.org/en/node/139271
    publisher: United Nations
  - title: Usage statistics of Arabic as content language on the web
    url: https://w3techs.com/technologies/details/cl-ar-
    publisher: W3Techs
  - title: Qatar's population increases by 2.3 per cent in 2025
    url: https://thepeninsulaqatar.com/article/05/01/2026/qatar-population-increases-by-23-in-2025
    publisher: The Peninsula (reporting National Planning Council data)
  - title: Arabic must in invoices and purchase bills
    url: https://thepeninsulaqatar.com/article/11/10/2016/Arabic-must-in-invoices-and-purchase-bills
    publisher: The Peninsula
  - title: MEC reaps benefits of Arabisation initiative
    url: https://www.gulf-times.com/story/593335/MEC-reaps-benefits-of-Arabisation-initiative
    publisher: Gulf Times
  - title: Authoring HTML, handling right-to-left scripts (W3C Working Group Note)
    url: https://www.w3.org/TR/i18n-html-tech-bidi/
    publisher: World Wide Web Consortium
  - title: Bidirectionality
    url: https://m2.material.io/go/design-bidirectionality
    publisher: Google Material Design
  - title: Right to left (Human Interface Guidelines)
    url: https://developer.apple.com/design/human-interface-guidelines/right-to-left.md
    publisher: Apple
key_facts:
  - label: People who use Arabic daily
    value: More than 400 million
    source: United Nations, World Arabic Language Day
  - label: Share of websites with Arabic as content language
    value: "0.6%"
    source: W3Techs (1.0 per cent among the top million sites)
  - label: Qatar's population at end of December 2025
    value: "3,214,609"
    source: National Planning Council, reported by The Peninsula, 5 January 2026
review_notes: |
  - Law No. 8 of 2008: press reports differ on which articles carry the Arabic-invoice rule (Articles 7, 8 and 11 per The Peninsula; Article 17 referencing 7, 8 and 11 per Gulf Times). Obtain the consolidated Arabic text (amended by Law No. 7 of 2018) before quoting article numbers.
  - The W3Techs share is a daily-updated figure; record the date it was checked before publication.
  - Confirm with the Clinic Manager team that the staff interface remains English-only and whether an Arabic staff interface is planned.
  - Confirm LA EDEL's status (demonstration build with indexing off) on the day of publication.
  - The claim that most Qatar residents are expatriates is widely reported; we have not cited a nationality breakdown from the National Planning Council. Add one if available.
  - A quote from a Doha clinic manager or an Arabic-speaking receptionist about English-only screens would strengthen the piece.
---
Every receipt printed by Clinic Manager, an outpatient clinic system built for Qatar, carries Arabic. Not because the clinic asked for it, and not because the patients needed it, though some do, but because the law requires it. Qatar's Consumer Protection Law, Law No. 8 of 2008, obliges suppliers to issue invoices to consumers in Arabic, with another language permitted alongside. The Ministry of Economy and Commerce has said publicly that it "will not tolerate any violations" of the rule.

The same product's staff screens, the ones the receptionist and the doctor look at all day, are English only. That was a decision, recorded in the project's engineering notes, not an oversight. The receipt is bilingual because the state demands it; the workplace is monolingual because the team judged that its first clinic's staff work in English.

That split, Arabic where the law or the customer requires it and English everywhere else, is the quiet default of business software across the Gulf. This article is about whether it is still the right default, and what "bilingual" costs when it is taken seriously.

## The numbers that frame the argument

The United Nations says Arabic is used daily by more than 400 million people. W3Techs, which surveys the content language of websites, puts Arabic on 0.6 per cent of all sites whose language it can identify, and 1.0 per cent of the top million. The gap between speakers and content has been remarked on for a decade; it has not closed much.

Qatar complicates the picture rather than simplifying it. The National Planning Council put the country's population at 3,214,609 at the end of December 2025, and the great majority of those residents are expatriates, many of whom work in English rather than Arabic. A Doha clinic's receptionist may be Filipino; its patients Qatari, Egyptian, Indian and British on the same morning; its regulator Arabic-speaking by law.

So "bilingual" in the Gulf is not a courtesy to a minority. It is a description of the room.

## What bilingual actually demands

Translation is the smallest part. Two products built for the region by the publisher's group show how much more there is, because each drew the line in a different place.

LA EDEL, a luxury fashion storefront designed for Doha, is a demonstration build with search indexing switched off and a test checkout. It is described by its builders as "bilingual (English / العربية)" throughout: storefront and administrative dashboard alike. Here Arabic is the customer's language, and the shop is laid out to be read from the right.

Clinic Manager, the more mature of the two in code, is bilingual where the law bites and English where staff work. The team's product page lists "Arabic on every receipt" among the things built for Qatar.

Neither choice is wrong. But only the first has paid the full price of bilingualism, and the price is mostly layout.

## Right-to-left is not a translation problem

Arabic runs from right to left, and a right-to-left interface is not an English interface with the words swapped. Google's Material Design guidance describes the switch as *mirroring*: "an RTL layout is the mirror image of an LTR layout", affecting layout, text and graphics. Padding and margins flip sides. Back and forward arrows must be mirrored, because "forward" now points left. Icons of physical objects, a keyboard, a headset, must not be mirrored, because a mirrored keyboard is simply wrong.

Apple's Human Interface Guidelines add the exceptions that trip up careful teams: numbers and Latin-script product names stay left to right inside Arabic text; phone numbers "are laid out from left-to-right in all languages"; some components keep a fixed design regardless of locale. The W3C's long-standing note on authoring HTML for right-to-left scripts makes the underlying point: Arabic text is almost always *bidirectional*, because embedded numbers, prices, codes and foreign names still run the other way, and the markup has to say so explicitly or browsers will guess.

For a clinic system this is not abstract. A prescription is Arabic drug instructions wrapped around a Latin drug name, a dose in Western digits and a date. An invoice is an Arabic description next to a riyal amount next to a Latin invoice number. Get the direction markers wrong and the number reads backwards, which in medicine is not a cosmetic error.

The engineering cost is real, and it is why so many products stop at the receipt. Every screen needs logical rather than physical layout rules; every icon needs a decision; every form needs testing with a long Arabic string and a short English one. Teams that start English-only and add Arabic later usually discover that the retrofit is a rewrite of the layout layer.

## The case for paying it anyway

Three arguments say the Gulf default should change.

The first is regulatory direction. Qatar already requires Arabic invoices and labelling; the 2016 reporting on enforcement shows the ministry treating the rule as live, not ceremonial. Software that can only produce Arabic as an afterthought is software that will be patched each time the rule is extended.

The second is the staff. English-only screens assume English-reading staff. That holds in a West Bay clinic staffed by expatriates; it holds less well in a Saudi provincial practice, an Omani government clinic or a Jordanian pharmacy, all of which are on the stated expansion lists of regional software vendors. A product that wants the wider region eventually needs Arabic for the people who use it eight hours a day, not just for the people who receive a receipt.

The third is the gap itself. If Arabic is 0.6 per cent of the web and 400 million people's daily language, then well-made Arabic software is scarce, and scarcity is a commercial position.

## The case for not paying it yet

The counter-argument is the one Clinic Manager's team implicitly made: build for the clinic you have. A first customer with English-speaking staff does not benefit from an Arabic staff interface, and an unlaunched product has more urgent problems than mirrored icons. The law's requirement, Arabic on the document the consumer receives, is met. Everything beyond that is a roadmap item, and roadmaps should be ordered by what customers ask for.

That is a defensible position for one clinic. It becomes less defensible with each clinic added outside the English-speaking enclave of Doha's private sector.

## What remains to be seen

Neither product has yet put a full bilingual interface in front of paying users: LA EDEL is a demonstration and Clinic Manager's staff screens are English. The argument for bilingual software in the Gulf is therefore still an argument, not a result. The test will come when one of them, or a competitor, has an Arabic-speaking clinic or shop on the phone asking why the button is on the wrong side. We will be interested in which product gets that call first, and how long the fix takes.
