---
slug: a-corporate-website-is-infrastructure
locale: en
title: A corporate website is infrastructure
subtitle: The public site of a twelve-company Doha group was rebuilt in 2026 to a QA report, a contrast ratio and a routing rule. What the engineers did, and what they refused to write, is a case study in treating a website as a utility rather than a brochure.
kicker: Feature
excerpt: PETIC Holding's rebuilt website pre-renders its metadata, runs no analytics, passes thirteen browser tests and declined to pad thin pages. A case study in treating a corporate site as infrastructure, with disclosure.
kind: feature
category: digital-transformation
tags: [corporate-websites, web-performance, accessibility, qatar]
authors: [editorial-desk]
companies: [petic-holding]
disclosure: owned
disclosure_note: PETIC Holding is part of the group that owns this publication, and its corporate website is a project in the publisher's portfolio. The facts below come from the website and its repository documentation.
cover:
  src: /images/companies/petic-holding/about-hero.webp
  alt: Photograph used on the About page of the PETIC Holding corporate website
  caption: The About page hero of peticholding.com, one of the pages whose metadata is now pre-rendered for search engines and messaging apps.
  credit: PETIC Holding
  license: Company asset
status: draft
published_at: 2027-01-06T08:00:00+03:00
is_featured: false
is_editors_pick: false
seo_title: A corporate website is infrastructure
seo_description: How a Doha group's corporate website was rebuilt to a QA report, with pre-rendered metadata, a 4.63:1 contrast ratio, no analytics and a refusal to invent copy.
sources:
  - title: PETIC Holding corporate website
    url: https://www.peticholding.com
    publisher: PETIC Holding
  - title: Defining the Core Web Vitals metrics thresholds
    url: https://web.dev/articles/defining-core-web-vitals-thresholds
    publisher: Google (web.dev)
  - title: "Data Protection & Privacy 2026: Qatar, law and practice"
    url: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice
    publisher: Chambers and Partners
  - title: Creating helpful, reliable, people-first content
    url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    publisher: Google Search Central
  - title: Engaz for Oil & Gas website
    url: https://www.engazenergy.com
    publisher: Engaz for Oil & Gas
  - title: "Mastercard SME Confidence Index: 72% of SMEs in MENA project similar or increased revenue in 2023"
    url: https://newsroom.mastercard.com/news/eemea/en/newsroom/press-releases/en/2023/september/mastercard-sme-confidence-index-72-of-smes-in-mena-project-similar-or-increased-revenue-in-2023
    publisher: Mastercard
key_facts:
  - label: Routes with pre-rendered metadata on peticholding.com
    value: "27"
    source: Company and product inventory, 2026-12-06 (petic-holding repository, CODE-PLAN)
  - label: Contrast ratio of the brand gold after correction
    value: "4.63:1"
    source: Same; the accessibility guidelines' minimum for normal text is 4.5:1
  - label: Browser tests run against each production build
    value: "13"
    source: Same (Playwright end-to-end tests)
  - label: Group companies and sectors presented on the site
    value: 12 companies, 7 sectors
    source: Same (petic-holding/src/lib/companies.ts, src/lib/routes.ts)
review_notes: |
  - Owned-company story; show the owner before publication. The relationship between PETIC Holding and the publisher is not stated in any repository and is treated as affiliated by over-disclosure.
  - The site carries "N+" marketing statistics (years, projects, workforce, clients) that are unsourced in the repository. This article does not repeat any of them and says in one sentence that they are not independently verifiable; the owner may object. Keep the sentence unless the figures are sourced.
  - WCAG 4.5:1 minimum for normal text is stated from general knowledge of WCAG 2 success criterion 1.4.3; add the W3C URL when the desk can retrieve it.
  - Core Web Vitals thresholds and PDPPL cookie-consent rules are cited from the project's SEO research notes (web.dev, Chambers); confirm both pages.
  - Question for the engineers (on the record): what was the Core Web Vitals field data for the site before and after the rebuild? The repository records bundle and image sizes but not measured load times.
---
In the planning document for the rebuilt website of PETIC Holding, a diversified group headquartered in Al-Nasr Tower in Doha's West Bay, there is a line explaining why several of the site's pages are short. The engineers had been asked whether the thin sector pages could be filled out. Their recorded answer was that writing more would mean inventing claims about real businesses, and they declined.

It is a small decision, and it is the right place to start a story about corporate websites, because it is the opposite of what most of them do. The group's site, peticholding.com, presents twelve companies across seven sectors, from an oil and gas contractor established in 1991 to a jeweller, and it was rebuilt during 2026 to the specifications of an external quality-assurance report. PETIC Holding is part of the group that owns this publication, which is why we have the planning document and why this piece carries the label it does. The case is worth making anyway, because the lesson is general: a corporate website is not marketing. It is infrastructure, and it should be engineered like it.

## What a website is for, when nobody is looking

A corporate site has three audiences, and only one of them is a person reading it. The second is a search engine, which decides whether the company exists when someone types its name. The third is every other machine that will ever fetch a link to it: the messaging app that renders a preview when a sales manager shares a page on WhatsApp, the bank's compliance tool checking that the address matches the registration, the procurement portal that wants a URL in the supplier form. Mastercard's 2023 survey of SME owners across the Middle East and North Africa found 91% naming the digitisation of operations as a growth driver; for most of them, the website is the first operation that gets digitised, and the one that every later system points back to.

For those machine audiences, the site is a set of facts that must be served correctly: the company's name, spelled the same way everywhere; its address; what it does; the title and description of each page. The PETIC Holding site is built as a single-page application, a modern web pattern in which the browser downloads one bundle of code and assembles each page itself. It is fast and pleasant for the human reader and, out of the box, nearly blind to the machines, which receive the same empty shell for every address and have to run the code to find out what the page is about. Some do. Many do not.

## The QA report and what it required

The report arrived on 8 September 2026. The engineering response, recorded in the repository's planning document, reads like a list of the things a brochure site never has to think about.

Metadata was pre-rendered: 27 separate files, one per route, so that a request for the energy sector page or the contact page returns the correct title, description and sharing image without running any code. A routing guard was added that simulates, in development, the order in which the hosting platform serves files, so that a deep link behaves identically on an engineer's laptop and in production; the alternative is the familiar corporate-site bug in which a link shared from the home page works and the same link pasted into a new tab shows a blank page.

The brand's gold text was adjusted until it reached a contrast ratio of 4.63:1 against its background, clearing the 4.5:1 minimum that the Web Content Accessibility Guidelines set for normal text. Security headers were added. Images were cut from 13.6 MB to 5.4 MB and the JavaScript bundle from 351 kB to 241 kB, which matters because Google's Core Web Vitals judge a page partly on how quickly its largest visible element appears, with 2.5 seconds as the threshold for "good". Thirteen browser-automation tests now run against the production build before each deployment, checking that the routes resolve, the metadata is present and the pages render.

And one thing was removed rather than added. The site runs no analytics at all. Under Qatar's Personal Data Privacy Protection Law, as the practice guides summarise it, analytics and advertising cookies require prior, explicit consent, and a consent banner is a piece of infrastructure in its own right, with its own failure modes. The engineers' recorded decision was that a corporate site which does not sell anything online does not need to know who its visitors are badly enough to justify asking them. The group's visitor count is unknown and, by design, nobody's business.

## What the site refuses to say

The content decisions are the more unusual part. The site's twelve company profiles are authored in a structured data file in the codebase rather than in a content-management system, which means every company has exactly the same fields, a tagline, a description, a logo, a sector, and that a change to the address is a change in one place. The evidence the site offers for its claims is mostly documentary: fourteen registration certificates reproduced as images for the manufacturing companies, including certificates from the Rwanda Standards Board for the group's appliance brands, and eight reference letters and appointments from clients and partners of the energy business.

The site also carries numeric claims of the kind corporate websites usually carry, years in business, projects completed, workforce, clients, and those are not sourced in the repository. We do not repeat them here, and we would advise any reader to treat such counters on any corporate site, this group's included, as decoration rather than data until a document backs them.

What distinguishes this site is the refusal recorded in the planning note. Faced with pages that looked thin, the engineers did not generate copy. Google's own guidance on helpful content asks whether a page was written for people and whether it demonstrates first-hand knowledge; a sector page padded with paragraphs about "comprehensive solutions" demonstrates neither, and a human reader can smell it. A short page that says what the company does and shows its certificate is infrastructure. A long page that says nothing is noise.

## Infrastructure has a maintenance budget

The useful way to think about a corporate site, once it has been built this way, is as a utility with a maintenance schedule rather than a project with a launch date. The questions that follow are the questions one would ask of any piece of infrastructure. Who is responsible when a company's phone number changes? Which tests run before a change goes live? Where is the record of what the site claims and where each claim came from? What happens to the site if the hosting provider or the domain registrar sends a renewal notice to a mailbox nobody reads?

The group's other sites show the same pattern at different stages. The site of Engaz for Oil & Gas, the group's energy contractor, is fully bilingual in English and Arabic with right-to-left layout, which is its own category of infrastructure problem and one most Gulf corporate sites handle badly. The site of the group's coffee and grain trader was found in an audit to be served from a builder's hosting rather than its own, with redirects written but never applied, and was rebuilt. None of this is glamorous. All of it is the difference between a company that can be found and verified and one that cannot.

What the repository does not record, and what we have asked the engineers for, is the measured result: the site's Core Web Vitals in the field before and after the rebuild, and whether its search visibility changed. Bundle sizes and contrast ratios are inputs. The output is whether the machines, and the people behind them, can now find the group and believe what they find.
