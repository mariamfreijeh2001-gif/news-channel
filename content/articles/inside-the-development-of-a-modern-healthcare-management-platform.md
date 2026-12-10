---
slug: inside-the-development-of-a-modern-healthcare-management-platform
locale: en
title: Inside the development of a modern healthcare management platform
subtitle: "Clinic Manager began as low-code output for one private clinic in Qatar and was rewritten into a 167-table system where the database decides who sees what. Its engineers' own notes record what that cost, including a bug that kept coming back."
kicker: Feature
excerpt: "How an outpatient EMR for one Qatari clinic grew to 167 tables, 500-odd migrations and 2,600 tests, why its developers moved every access rule into the database, and the date bug behind most of its history."
kind: feature
category: healthcare-technology
tags: [electronic-medical-records, row-level-security, qatar, software-engineering]
authors: [editorial-desk]
companies: [clinic-manager]
disclosure: owned
disclosure_note: Clinic Manager is built by a company in the group that owns this publication. Facts in this story come from the product's own repository documents as recorded in the group's company inventory.
cover:
  src: /images/companies/clinic-manager/hero-home.webp
  alt: The Clinic Manager home board for a clinic's front desk, showing the day's schedule and queue
  caption: The home board, as presented on the product website. The organisation shown on the platform today is a demonstration clinic with synthetic data.
  credit: Clinic Manager
  license: Company asset
status: draft
published_at: 2026-12-16T08:00:00+03:00
is_featured: false
is_editors_pick: false
seo_title: Inside the build of a clinic EMR for Qatar
seo_description: "How Clinic Manager grew from low-code output for one Qatari clinic to a 167-table EMR with database-enforced access, Arabic receipts and a recurring date bug."
sources:
  - title: Row Level Security
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
    publisher: Supabase
  - title: Row Security Policies (PostgreSQL documentation)
    url: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
    publisher: PostgreSQL Global Development Group
  - title: "A01:2021 – Broken Access Control"
    url: https://owasp.org/Top10/2021/A01_2021-Broken_Access_Control
    publisher: OWASP Foundation
  - title: Law No. 8 of 2008 on Consumer Protection (English translation)
    url: https://alp.unescwa.org/sites/default/files/2021-09/Law%20no.%208%20of%202008%20on%20Consumer%20Protection_EN.pdf
    publisher: UN ESCWA Arab Legislation Portal
  - title: Qatar National Health Insurance, data management directive
    url: https://qhis.moph.gov.qa/documents/76932/124581/QNHI-DATA-MANAGEMENT-ENG.pdf
    publisher: Ministry of Public Health, Qatar
key_facts:
  - label: Database tables, with row-level security on all but one
    value: "167 (RLS on 166)"
    source: Clinic Manager architecture document, 30 August 2026 (company inventory)
  - label: Unit tests passing at the 14 October 2026 gate
    value: "2,668"
    source: Clinic Manager handoff document, 13–14 October 2026 (company inventory)
  - label: Migration files on disk, December 2026
    value: "503"
    source: Company inventory, read from the repository on 6 December 2026
review_notes: |
  - The low-code (Lovable) origin is recorded in the repository (CLAUDE.md: "progressively rewritten; no lovable string remains in src/"). The inventory's caveat says a story on this "should be framed with the owner". Confirm the owner is comfortable with the paragraph as written before publication.
  - The clinic the system was built for is a real private clinic in Qatar whose owner is a physician; neither is named here and must not be without consent. The organisation currently on the platform is described in the roadmap as a demonstration environment with synthetic data; we do not name it.
  - Figures: 167 tables / 166 with RLS / 295 triggers / 182 functions date from 30 August 2026; 2,668 unit tests and 104 Playwright tests from the 14 October gate; 503 migrations counted on disk on 6 December. Confirm none has moved materially.
  - The "Six hundred price rows. Forty staff, eleven departed. Four years of history" line is from the product website's proof strip; confirm the owner is content for it to be quoted and that it refers to the original clinic's data.
  - Pricing (QAR 490/990/1,790) is deliberately omitted here; it is the subject of a separate story and needs owner confirmation for editorial use.
  - Ask the lead engineer for a quote on the browser-clock bug and on the "never run db push" rule.
---
"A large share of this codebase's historical bugs are one bug: something computed a date on the browser's clock." That sentence sits near the top of the engineering notes for Clinic Manager, an outpatient electronic medical record (EMR) built for a single private clinic in Qatar and now being prepared, by a company in the group that owns this publication, as a product for other clinics. It is not the kind of sentence that appears in a brochure. It is the kind that appears when a team has fixed the same class of mistake enough times to give it a name.

The clinic runs on Asia/Qatar time. Its patients' phones, laptops and the occasional staff machine do not always agree. A booking computed on the wrong clock lands on the wrong day; a receipt dated by the browser carries the wrong date into a legal document. The fix, in the end, was a rule rather than a patch: dates are computed by the server and the database, never by the device in front of the user. Most of what is interesting about this system follows the same shape. A problem appears in the clinic; the team decides the software should refuse to let it happen again; the refusal is moved as far down the stack as it will go.

## From low-code output to a rewrite

Clinic Manager did not start as a hand-built system. Its repository records that it began as output from a low-code builder and "has been progressively rewritten; no lovable string remains in src/". That origin is common and rarely admitted. Low-code tools are good at producing a working screen in an afternoon and poor at producing a system that a clinic can run for four years, and the gap between the two is where most of the engineering effort went.

By 30 August 2026, when the team wrote its architecture document, the system had around 510 TypeScript files and roughly 105,000 lines of code, 66 routes, 167 database tables, 288 migrations, 295 triggers and 182 database functions, with 1,425 unit tests. By 22 October the file count had almost doubled to 929, the migrations to 486 and the unit test files to 197, with 18 browser test suites. On 6 December, when this publication's researchers read the repository, there were 503 migration files on disk. At the quality gate of 14 October, 2,668 unit tests and 104 end-to-end browser tests passed.

Those numbers are worth pausing on because they measure something a demo cannot: how many times the team has changed its mind about the shape of the data, and how much of the system's behaviour is pinned down by a test that would fail if it changed. Each migration is a recorded decision. Five hundred of them, for one clinic, is a long argument with reality.

## What the clinic needed

The product's own feature inventory, dated 20 September 2026, lists what that argument produced. A patient registry with national-ID lookup and duplicate detection, with import from CSV and a merge function for the duplicates that got through anyway. A diary in month, week, day and list views with "hard availability gates" and an explicit out-of-hours override, so that the system says no to a booking outside working hours unless someone with the right to override says yes. Walk-ins and a queue. A nurse station with triage. Consultations with diagnosis quick picks, prescriptions with safety checks, laboratory and imaging worklists that flag critical results. Billing with numbered receipts, an insurance split between co-pay and insurer, claims tracking, and a cash till that requires a second person to review the close. Human resources: leave, attendance, payroll, commissions. A patient portal, present but switched off for launch. Export functions for FHIR and C-CDA, the two formats other health systems can read.

The website's one line of evidence for all this is deliberately plain: "Six hundred price rows. Forty staff, eleven departed. Four years of history." It is the kind of claim an outside reporter can at least interrogate, which is why it is quoted here rather than any adjective.

Qatar is built into the system rather than painted on. It bills in riyals, keeps the phone country at +974, treats Friday as part of the weekend, and prints every invoice and receipt in Arabic because the consumer protection law, Law No. 8 of 2008, requires suppliers to use Arabic when issuing invoices to consumers. The staff screens, by an explicit decision, are English-only. The market research the team did in October 2026 also found that health insurance data must be hosted inside Qatar under a Ministry of Public Health directive, and that health data needs a permit under the personal data law; those findings shaped where the system can run as much as what it does.

## The database as the gatekeeper

The most consequential decision is the one that is hardest to see from a screenshot. Access to data in Clinic Manager is enforced by the database. Of its 167 tables, 166 carry Postgres row-level security (RLS), a feature that attaches a condition to every query so that a row is only returned, or changed, if the condition is true for the user asking. The public website states the consequence in one line: doctors see only their own patients.

The reason to do it this way is in the OWASP Foundation's ranking of application security risks, where broken access control has been number one since 2021. OWASP's advice is to deny by default and to implement access control once, in one place, so that it is reused rather than rewritten on every screen. RLS is the database's version of that advice. Postgres documents that a table with row security enabled and no applicable policy denies everything; Supabase, the hosted Postgres the system runs on, documents that once RLS is switched on, its API returns no data until policies exist, and recommends that grants and policies be written in the same migration so they cannot drift apart.

The cost is real. RLS adds work to every query, and a policy written wrongly fails silently by showing nothing, not by showing an error. That is why the repository carries 69 live-database verification scripts alongside the unit tests, and why its README contains an instruction in capitals never to run the hosted platform's shortcut command that pushes schema changes directly to the database, bypassing the migration history. With hundreds of migrations and a live clinic's data behind them, the ordinary developer convenience is the dangerous one.

> Every rule the clinic cares about has been moved to the one place no screen can go around.

## Mental health in a general clinic

One module stands apart. In July 2026 the team wrote a redesign plan for a mental-health programme built on the Collaborative Care Model, the primary-care approach in which a care manager and a consulting psychiatrist support the treating physician. Clinic Manager gives psychologists, care managers and psychiatrists their own landing screens, distinct from the doctor's and the nurse's. It is an unusual thing to find inside an outpatient EMR, and it raises a question the access model has to answer: a care team, by definition, shares patients, which sits awkwardly with "doctors see only their own". How the policies reconcile the two is a question this publication has put to the team.

## What is not yet built

The honest status is the one in the roadmap. The commercial plan has five phases, from stabilising the one clinic (A) through pilot-readiness (B) and multi-clinic infrastructure (C) to a website and organisation integration under the product's own name (D) and commercial operations (E). A control plane for provisioning clinics, with plans, subscriptions and demo requests and a rule of "no patient data, ever", exists in code alongside an owner console. At the time of writing it had not been deployed anywhere. The organisation on the platform is a demonstration clinic with synthetic data, reset most recently on 16 November 2026 with 14 fictional patients. Every real clinic, the roadmap says, including the one the system was built for, will be provisioned fresh.

The product name and domain are listed in the roadmap as open items. So, as of the last commit on 16 November, is the legal entity that will sell it. What exists is a system that has absorbed four years of one clinic's decisions and written most of them down as rules the database enforces. Whether a second clinic's decisions fit the same rules is the question the next phase is designed to answer.
