---
slug: from-low-code-prototype-to-production-software
locale: en
title: From low-code prototype to production software
subtitle: Three of the group's web projects began life in Lovable, the Stockholm builder that turns a prompt into a working site. All three were later rewritten by hand. The numbers from those rewrites show what a prototype leaves behind, and what it takes to remove it.
kicker: Feature
excerpt: A corporate site, a trading company's site and a clinic EMR all started as low-code builds and were rewritten. Bundle sizes, removed components and an external QA report show what moving from prototype to production actually involves.
kind: feature
category: technology
tags: [low-code, software-engineering, web-performance, corporate-websites]
authors: [editorial-desk]
companies: [petic-holding, alkhlejia-aldwaliya, clinic-manager]
disclosure: owned
disclosure_note: PETIC Holding, Al Khalejia Alduwaliya and Clinic Manager are companies or products of the group that owns this publication. The engineering facts below come from their repositories' own documentation.
cover: null
status: draft
published_at: 2026-11-30T07:30:00+03:00
is_featured: false
is_editors_pick: false
seo_title: From low-code prototype to production software
seo_description: "What rewriting three Lovable-built projects by hand involved: bundle sizes cut, components removed, a QA report and the rules that followed."
sources:
  - title: Vibe-coding startup Lovable raises $330M at a $6.6B valuation
    url: https://techcrunch.com/2025/12/18/vibe-coding-startup-lovable-raises-330m-at-a-6-6b-valuation/
    publisher: TechCrunch
  - title: As Lovable hits $200M ARR, its CEO credits staying in Europe for its success
    url: https://techcrunch.com/2025/11/19/as-lovable-hits-200m-arr-its-ceo-credits-staying-in-europe-for-its-success
    publisher: TechCrunch
  - title: Gartner forecasts worldwide low-code development technologies market to grow 20% in 2023
    url: https://www.gartner.com/en/newsroom/press-releases/2022-12-13-gartner-forecasts-worldwide-low-code-development-technologies-market-to-grow-20-percent-in-2023.
    publisher: Gartner
  - title: PETIC Holding corporate website
    url: https://www.peticholding.com
    publisher: PETIC Holding
  - title: Al Khalejia Alduwaliya website
    url: https://www.akd.qa
    publisher: Al Khalejia Alduwaliya
  - title: Defining the Core Web Vitals metrics thresholds
    url: https://web.dev/articles/defining-core-web-vitals-thresholds
    publisher: Google (web.dev)
key_facts:
  - label: JavaScript shipped by the PETIC Holding site, before and after the rewrite
    value: 351 kB to 241 kB
    source: Company and product inventory, 2026-12-06 (petic-holding repository, CODE-PLAN)
  - label: Images on the PETIC Holding site, before and after
    value: 13.6 MB to 5.4 MB
    source: Same, after the external QA report of 8 September 2026
  - label: UI components removed from the PETIC Holding build
    value: 44 of 49
    source: Same; 54 images and 149 lockfile entries were also removed or repointed
  - label: Lovable annual recurring revenue, November 2025
    value: USD 200m
    source: TechCrunch, 19 November 2025
review_notes: |
  - Owned-company story. The inventory (section 8, caveat 10) says a Lovable-origins story "should be framed with the owner"; show the owner the draft before publication.
  - All engineering figures are quoted exactly from the inventory, which cites petic-holding/docs/CODE-PLAN.md, alkhlejia-aldwaliya/docs/MIGRATION-AND-SEO-PLAN.md and medicalsoftware/CLAUDE.md. The editor should spot-check two of them against the repositories.
  - The Core Web Vitals thresholds cited (LCP 2.5 s) come from the project's SEO research notes citing web.dev; confirm the page still states them.
  - Question for the engineers (on the record): how many engineer-days did each rewrite take, and what did the Lovable subscription cost over the prototype period? Neither figure is in the repositories.
---
In September 2026 an external reviewer sent the engineers of peticholding.com, the corporate website of the Doha group that owns this publication, a quality-assurance report. The site had been built, like a great many corporate sites in 2025 and 2026, in Lovable, the Stockholm company whose software turns a written description into a working React application. The report found what such reports usually find: a site that looked finished and was not. By the time the engineers had worked through it, 44 of the 49 user-interface components in the build had been removed, 54 images deleted, 149 entries in the dependency lockfile repointed away from the builder, the JavaScript shipped to each visitor cut from 351 kB to 241 kB and the images from 13.6 MB to 5.4 MB.

That rewrite was one of three. The website of Al Khalejia Alduwaliya, a Doha coffee and grain trader in the same group, and Clinic Manager, an outpatient clinic record system built for a Qatari clinic, both began as Lovable output and were both rewritten by hand. Because all three belong to the publisher's group, we have access to the documentation of what the rewrites involved, which is rarer than the rewrites themselves. This is an engineering story, and its subject is what a prototype leaves behind.

## Why everything starts in a builder now

Lovable is the most visible of a new generation of tools in which a person describes an application in plain language and receives running code. TechCrunch reported in November 2025 that the company had reached USD 200m in annual recurring revenue, and in December 2025 that it had raised USD 330m at a USD 6.6bn valuation, roughly five months after a round that valued it at USD 1.8bn. Gartner had forecast as early as December 2022 that the broader low-code market would reach USD 26.9bn in 2023 and that by 2026 at least 80% of the users of such tools would sit outside formal IT departments.

The appeal for a business is obvious. A founder, a marketing manager or an owner can produce in an afternoon what used to take an agency a month, see it running at a public URL and change it by typing a sentence. For a prototype, a pitch or a test of whether anyone wants the thing at all, this is close to ideal, and it is how all three of the group's projects began.

The difficulty is that the output is a real codebase, and real codebases accumulate consequences. A builder optimises for showing you something quickly. It includes every component it might need, every image it generated along the way and a hosting arrangement that belongs to the builder rather than to you. None of this matters until the site is the public face of a business, at which point all of it does.

## What the audit of a trading company's site found

The clearest record is the Al Khalejia Alduwaliya site. A dated audit on 28 July 2026 found that akd.qa was still being served from the builder's hosting on Cloudflare, that a configuration file for the intended host, Vercel, was present but inert, that 35 search-engine redirects had been written but never applied, that several pages returned "soft 404s" (a page that says "not found" while telling the search engine it was found), and, separately from the code, that the brand name collided in search results with two established Qatari companies and was spelled six different ways in transliteration.

None of these is a visual defect. A visitor to the site would have seen a finished company website. A search engine saw a site that was not where it claimed to be, with pages that lied about their own status and a name it could not reliably match. The rewrite replaced the builder output with a clean application in which a single data constant describes the company, its legal name, its address and its accepted transliterations, and from that one source generates the structured data, the social-sharing metadata and the contact page. When the company's postal box changed, the last commit in the repository, the change was made in one place.

## What the corporate site's QA report required

The PETIC Holding rewrite is documented in more detail, because the external QA report of 8 September 2026 gave the engineers a checklist. The site is a single-page React application hosted as static files, which means it has no server to generate the title and description a search engine or a messaging app sees when a link is shared. The fix was to pre-render 27 separate metadata files, one per route, and to add a routing guard that simulates the serving order of the host so that a deep link to a sector page behaves the same in development as in production.

Accessibility was a second strand. The brand's gold text on its backgrounds fell short of the contrast that accessibility guidelines require for normal text; it was adjusted to a ratio of 4.63:1. Security headers were added. The decision was taken, and recorded, to run no analytics at all on the site, which removes a category of third-party script and a category of consent obligation under Qatar's data-protection law in one move.

Then the weight. Removing 44 of 49 interface components and 54 images is the kind of figure that tells you how a builder works: it had scaffolded a full component library of which the site used five, and generated images at every iteration of the design. The resulting cut in JavaScript, from 351 kB to 241 kB, and in images, from 13.6 MB to 5.4 MB, matters because Google's Core Web Vitals judge a page partly on how quickly its largest visible element appears, with 2.5 seconds as the threshold for "good"; on a mobile connection in Doha, an extra eight megabytes of images can be the difference between passing and failing. Thirteen browser-automation tests now run against a production build before every deployment.

## What a clinic record system had to shed

Clinic Manager is the most serious of the three cases, because it is not a brochure. It is an electronic medical record for an outpatient clinic in Qatar: patient registry, appointment diary, nurse triage, consultations, prescriptions, laboratory and imaging worklists, billing with insurance co-pay splits and Arabic receipts. By late 2026 it comprised 167 database tables with row-level security on all but one, more than 500 migration files and more than 2,600 unit tests, plus browser tests and 44 suites that verify the live database's behaviour.

Its engineering notes record that it "began as Lovable low-code output" and "has been progressively rewritten; no lovable string remains in src/". That last clause is a test, not a boast: a build that finds the builder's name anywhere in the source fails. The same notes contain a line any engineer who has inherited a prototype will recognise: a large share of the codebase's historical bugs were one bug, something computing a date on the browser's clock rather than the clinic's. A prototype does not care what time zone it is in. A clinic in Doha, printing a receipt the Consumer Protection Law requires in Arabic with a date on it, cares a great deal.

> A prototype is a demonstration that something could work. Production is a promise that it will, every day, for people who did not build it.

The rewrite also introduced rules the prototype never had: migrations only, never a direct push to the schema; the database, not the application, as the enforcer of who may see which patient; every change audited. None of these can be typed into a builder as a sentence. They are the product of someone deciding that the software now has obligations.

## What this says about the tools

Nothing here is an argument against Lovable or its competitors. All three projects exist because a builder made starting cheap, and two of them would probably not have been started at all with an agency quote in hand. The argument is about what happens next, and the documentation of these three rewrites suggests a rough rule: the builder's output is a specification that happens to run. Treating it as the product means shipping the builder's hosting, its unused components, its generated images and its indifference to time zones, contrast ratios and search engines.

What we do not know, because the repositories do not record it, is what the rewrites cost in engineer-days, or what the builder subscriptions cost during the prototype phase. We have asked the engineers for both. Without those figures, the honest conclusion is narrower than a verdict: three projects started fast, and each one needed a second, slower start before it was fit to be relied on.
