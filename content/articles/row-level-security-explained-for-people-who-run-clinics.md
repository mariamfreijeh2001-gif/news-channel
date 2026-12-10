---
slug: row-level-security-explained-for-people-who-run-clinics
locale: en
title: Row-level security, explained for people who run clinics
subtitle: The rule that decides which patient records a receptionist can open is increasingly written inside the database rather than in the app. What that means, what it costs and what to ask a vendor.
kicker: Explainer
excerpt: Row-level security lets a database refuse to show a row to the wrong person, whatever the application does. A plain-language guide for clinic owners to the mechanism, its limits and the questions it raises.
kind: explainer
category: technology
tags: [row-level-security, postgres, supabase, healthcare-data]
authors: [editorial-desk]
companies: []
disclosure: none
cover: null
status: draft
published_at: 2026-12-17T08:00:00+03:00
is_featured: false
is_editors_pick: true
seo_title: Row-level security explained for clinic owners
seo_description: "What row-level security is, why medical software vendors are moving access rules into the database, what it costs, and what to ask a vendor before you buy."
sources:
  - title: Row Security Policies (PostgreSQL documentation)
    url: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
    publisher: PostgreSQL Global Development Group
  - title: Row Level Security
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
    publisher: Supabase
  - title: 45 CFR 164.312, Technical safeguards
    url: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312
    publisher: US Electronic Code of Federal Regulations
  - title: Controlling access to ePHI (HIPAA cybersecurity newsletter, summer 2021)
    url: https://www.hhs.gov/hipaa/for-professionals/security/guidance/cybersecurity-newsletter-summer-2021/index.html
    publisher: US Department of Health and Human Services
  - title: Multi-tenant data isolation with PostgreSQL Row Level Security
    url: https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security
    publisher: AWS Database Blog
  - title: Data Protection & Privacy 2026, Qatar; law and practice
    url: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice
    publisher: Chambers and Partners
  - title: Regulation (EU) 2016/679, Article 9, Processing of special categories of personal data
    url: https://www.legislation.gov.uk/eur/2016/679/article/9/adopted
    publisher: legislation.gov.uk
  - title: March 20 ChatGPT outage; here's what happened
    url: https://openai.com/index/march-20-chatgpt-outage/
    publisher: OpenAI
key_facts:
  - label: Postgres behaviour once RLS is enabled and no policy exists
    value: Default deny
    source: PostgreSQL documentation, Row Security Policies
  - label: Query time in Supabase's benchmark after wrapping a policy function in a sub-select
    value: 11,000 ms to 10 ms
    source: Supabase, Row Level Security guide
  - label: HIPAA audit controls (45 CFR 164.312(b))
    value: Required, not addressable
    source: US eCFR, 45 CFR 164.312 and Appendix A matrix
review_notes: |
  - The Supabase benchmark figures (11,000 ms to 10 ms; 99.94 per cent improvement with an index) come from the vendor's own guide; label as vendor benchmark if kept.
  - Verify against the current PostgreSQL manual that RLS arrived in 9.5 (2016); the documentation pages we saw do not state the version.
  - We would like a quote from a clinic IT manager or a Qatar-based health-data lawyer on what regulators actually inspect; none obtained yet.
  - Consider adding a short sidebar on how this applies to Clinic Manager, covered elsewhere in this publication; if added, companies and disclosure must change to owned.
---
A receptionist at a dental clinic opens the patient list. She sees 400 names. The dentist in the next room opens the same list and sees 120: only the patients booked with him. The accountant sees none of the names at all, only invoice numbers. Nobody wrote three different screens. The database handed each of them a different answer to the same question.

That is row-level security, usually shortened to RLS, and it is quietly becoming the way serious medical software decides who sees what. Vendors talk about it in sales meetings as though everyone knows what it means. Most clinic owners do not, and they should, because it changes where the risk in their software lives.

## Where the rule used to live

Traditional applications enforce access in the middle. The database holds every record; an application server sits in front of it; the server's code checks "is this user allowed to see this?" before passing data to the screen. The database itself trusts the server completely.

The weakness is obvious once stated. Every screen, every report, every export and every new feature has to remember to check. One forgotten check, in a search box or a PDF generator, and the rule is gone for that path. The database will happily return every row it is asked for.

Row-level security moves the rule into the database. In PostgreSQL, the open-source database used by a growing share of clinic products, a table can be switched into row-security mode. From then on the database applies *policies*: short rules in SQL that say which rows a given user may read, insert, change or delete. The PostgreSQL documentation describes the default once row security is on: if no policy exists, "a default-deny policy is used, meaning that no rows are visible or can be modified". The database starts from "nothing" and the policies open doors one at a time.

A policy can be *permissive* (it adds rows the user may see) or *restrictive* (it removes rows), can apply to one kind of command or to all of them, and carries a `USING` expression for rows being read and a `WITH CHECK` expression for rows being written. A dentist's policy on an appointments table might say, in effect, "rows where the dentist column equals the signed-in user".

## Why this suits medicine

Health records are the most regulated data most small businesses will ever hold. In the United States, the HIPAA Security Rule's technical safeguards at 45 CFR 164.312 require access controls with unique user identification and an emergency-access procedure, and require audit controls to "record and examine" activity in systems that hold electronic health information. The audit-controls standard is marked required, not merely "addressable", in the rule's own implementation matrix. Guidance from the Department of Health and Human Services adds that the rule does not dictate a method: "role-based access, user-based access, attribute-based access, or any other access control mechanisms the organization deems appropriate" can satisfy it.

Qatar's Personal Data Privacy Protection Law treats health data as a special category that generally needs prior regulatory approval to process, and the EU's GDPR prohibits processing health data except under listed conditions. None of these laws names a technology. What they share is a demand that an organisation be able to show, not just assert, that access is limited and recorded.

Row-level security helps with the showing. The policies are text in the database, they can be printed, read by an auditor and tested automatically. An AWS Database Blog post on multi-tenant isolation walks through exactly this pattern for software that serves many customers from one database, with the same warning about table owners being outside the policies unless the table is forced into row security.

## What it does not do

Three limits are worth knowing before you are impressed by the phrase in a demo.

First, administrators are outside the lock by default. The PostgreSQL documentation states that table owners "normally bypass row security" unless the table is altered with `FORCE ROW LEVEL SECURITY`, and that superusers bypass it always. A vendor whose support staff connect as the table owner can see everything. Ask who holds that role.

Second, policies only protect what goes through the database. Anything that copies data elsewhere, a search index, a reporting warehouse, a cache, a nightly export to a spreadsheet, is a separate door. The most instructive recent failure of a shared system, OpenAI's March 2023 incident in which users saw other users' chat titles, was a cache bug, not a database bug. The lesson travels.

Third, it costs speed. Supabase, a hosted Postgres platform widely used by small software teams, says plainly in its guide that "RLS adds overhead, especially for queries that scan many rows". Its performance notes show how badly a careless policy can behave: in the company's own benchmark, a policy that called a helper function on every row took about 11,000 milliseconds, and the same policy with the call wrapped in a sub-select so it ran once per query took 10. Adding an index on the column a policy filters by produced a 99.94 per cent improvement in another test. These are vendor numbers, but the direction is not in dispute: RLS done well is fast, RLS done lazily is not.

## The question underneath

Some products go further than using RLS as a second line of defence. They remove the middle entirely: the browser talks to the database directly, and the policies are the only access control there is. This is a bold design. It means every rule that matters is in one auditable place, and it means that a single wrong policy is exposed to the open internet with nothing in front of it.

Whether that is reckless or rigorous depends on testing. A vendor who can show automated tests that try, for every role, to read rows it should not see, and fail the build if any succeed, has something most traditional vendors cannot show. A vendor who cannot has moved the risk without reducing it.

## Five questions to ask a vendor

Which tables carry row-level security, and which do not? "All of them except the audit log" is a good answer; "the important ones" is not.

Who can bypass the policies, and is every bypass logged?

How are the policies tested? Ask to see a test fail.

What leaves the database? Reports, exports, backups, search, messaging, and how is access controlled on each copy?

What happens to speed when the clinic has 50,000 patients rather than 500?

Row-level security is not a certification and not a guarantee. It is a place to put the rule where it is hardest to forget. Clinic owners who learn to ask about it will find, quickly, which vendors have thought about where their rules live, and which have simply learned the phrase.
