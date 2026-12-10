---
slug: one-database-per-clinic-or-one-for-all-the-multi-tenancy-question
locale: en
title: One database per clinic, or one for all? The multi-tenancy question
subtitle: Clinic software has to keep every practice's patients apart, and there are two broad ways to do it. The choice decides who can see what, what a leak would look like, and what each clinic costs to run.
kicker: Explainer
excerpt: Clinic software has to keep every practice's patients apart. Here is how the three standard isolation models work, what a shared cache did to ChatGPT in 2023, and which path Clinic Manager, built by the publisher's group, is taking.
kind: explainer
category: technology
tags: [multi-tenancy, row-level-security, postgres, supabase]
authors: [editorial-desk]
companies: [clinic-manager]
disclosure: owned
disclosure_note: Clinic Manager is built by the publisher's group, which owns this publication.
cover: null
status: draft
published_at: 2026-11-20T09:10:00+03:00
is_featured: false
is_editors_pick: false
seo_title: One database per clinic or one for all? Multi-tenancy explained
seo_description: "How clinic software keeps practices apart: silo, bridge and pool models, Postgres row-level security, and the choice Clinic Manager is making for its multi-clinic phase."
sources:
  - title: SaaS partitioning models (Multi-tenant SaaS storage strategies)
    url: https://docs.aws.amazon.com/whitepapers/latest/multi-tenant-saas-storage-strategies/saas-partitioning-models.html
    publisher: Amazon Web Services
  - title: Multitenancy on Amazon RDS (Multi-tenant SaaS storage strategies)
    url: https://docs.aws.amazon.com/whitepapers/latest/multi-tenant-saas-storage-strategies/multitenancy-on-rds.html
    publisher: Amazon Web Services
  - title: Choose the right PostgreSQL data access pattern for your SaaS application
    url: https://aws.amazon.com/blogs/database/choose-the-right-postgresql-data-access-pattern-for-your-saas-application
    publisher: AWS Database Blog
  - title: Row Security Policies (PostgreSQL documentation)
    url: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
    publisher: PostgreSQL Global Development Group
  - title: Row Level Security
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
    publisher: Supabase
  - title: March 20 ChatGPT outage; here's what happened
    url: https://openai.com/index/march-20-chatgpt-outage/
    publisher: OpenAI
  - title: Data Protection & Privacy 2026, Qatar; law and practice
    url: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice
    publisher: Chambers and Partners
key_facts:
  - label: Tables with row-level security in Clinic Manager
    value: "166 of 167"
    source: Clinic Manager architecture document, 30 August 2026 (company inventory)
  - label: ChatGPT Plus subscribers whose payment details may have been exposed on 20 March 2023
    value: "1.2 per cent"
    source: OpenAI post-mortem of the 20 March 2023 outage
review_notes: |
  - Confirm the Clinic Manager figures (167 tables, RLS on 166, 295 triggers) are still current; they date from the 30 August 2026 architecture document.
  - "Avenir clinic - West bay" is described in the roadmap as the demo environment with synthetic data; we do not name it here. Confirm that is still the case.
  - Ask the Clinic Manager team whether Phase C is still planned as pooled tenants under RLS, or whether per-clinic projects are now preferred.
  - The MoPH "hosted inside the state of Qatar" point comes from the Clinic Manager market research document, not from a primary MoPH page we could verify; keep hedged or obtain the circular.
  - The description of the silo model's operational cost (migrations applied per clinic, per-project hosting) is drawn from the AWS guidance and general practice, not from any specific product; keep it generic.
---
Every clinic that buys software is also buying, whether it knows it or not, a decision about where its patients' records sit in relation to everyone else's. Some vendors give each clinic its own database: a separate Postgres instance, a separate storage bucket, often a separate login system, with nothing shared but the code. Others put every clinic's records in the same tables and rely on the database to show each clinic only its own rows. The question has a name, multi-tenancy, and it matters to any clinic owner choosing software because it decides what a bug or a breach would look like.

Clinic Manager, an outpatient clinic electronic medical record (EMR) built for Qatar by the group that owns this publication, is working from the second plan. Its roadmap describes a "multi-clinic infrastructure" phase in which many clinics would share one platform, kept apart by the database's row-level security (RLS) and a separate control plane that holds "no patient data, ever". We have an interest in explaining that choice honestly rather than declaring it the right one, so this piece sets out both models and what each asks a buyer to trust.

## Three ways to keep tenants apart

Amazon's guidance for software-as-a-service builders describes three partitioning models. In the *silo* model, each tenant's data is kept in fully separate storage. In the *bridge* model, tenants share infrastructure but get separate databases or schemas. In the *pool* model, every tenant's data sits in the same tables, with a tenant identifier on each row that the application and database use to pick out the right records.

The trade-off is the one you would expect in a building. Silo is the detached house: nothing leaks through a wall because there is no shared wall, but every house needs its own plumbing. Pool is the apartment block: cheaper per resident, easier to maintain, dependent on the locks. Amazon's summary is that the pool model "offers the least tenant isolation but costs the least", and it notes that many vendors mix the models. For Postgres, an AWS Database Blog post recommends one database per tenant over one schema per tenant when building the bridge model.

## What the locks are made of

In a pooled design the lock is row-level security. Postgres has had it since version 9.5. A table owner switches it on, then writes *policies*: SQL expressions that say which rows a given database role may see or change. The PostgreSQL documentation is explicit about the default: once row security is enabled on a table, if no policy exists, "a default-deny policy is used, meaning that no rows are visible or can be modified".

One detail from the documentation matters for clinic software: table owners and superusers bypass the policies unless the table is altered with `FORCE ROW LEVEL SECURITY`, so the people who administer the database are, by default, outside the lock.

Supabase, the hosted Postgres platform that Clinic Manager builds on, wraps the same mechanism. Its documentation describes RLS as authorisation rules that run inside the database on every request, warns that an API returns nothing until policies exist, and notes the cost: "RLS adds overhead, especially for queries that scan many rows."

## The case for the apartment block

Clinic Manager is further along the pooled path than it might appear. The architecture document written on 30 August 2026 records 167 tables with RLS on 166 of them, 295 triggers and 182 functions. The public product site promises that "doctors see only their own patients" and that access is "enforced by the database". The product began, in its own description, as "an outpatient clinic EMR for one private clinic in Qatar"; multi-tenancy is "on the roadmap", not shipped.

The commercial roadmap dated 12 October 2026 sets out the sequence: Phase A stabilises the one clinic; Phase B makes it pilot-ready; Phase C, estimated at six to 10 weeks, builds the multi-clinic infrastructure. A control plane for organisations, plans, subscriptions and demo requests exists in the repository, alongside an owner console, but the inventory of the group's code notes that it "has not been applied anywhere yet". The roadmap also says that every real clinic will be "provisioned fresh", and that the first organisation on the platform is a demonstration environment whose data "must remain synthetic".

Why pool? Operations. One schema means one set of migrations to run, one place to look when something breaks and one bill to pay. In Qatar, where a Chambers and Partners guide to the 2016 Personal Data Privacy Protection Law notes that processing health data generally requires prior regulatory approval, a single well-audited platform is also easier to document for a permit than dozens of separate ones.

## The case for the detached house

The silo is the model many small vendors start with, because it is the simplest thing to build when there is one customer: a database for that clinic, a storage bucket for its files, a login system for its staff. When the second clinic arrives, the vendor copies the arrangement. Hosted Postgres platforms make this easy, since a new project is a few clicks, and each project comes with its own instance, its own keys and its own backups.

The cost arrives later, and it is operational. Every change to the database structure, a new column, a new table, a corrected policy, has to be applied to every clinic's database, in order, and verified in each. A product that has been through a few hundred such changes carries a few hundred steps that each new clinic must replay, and a bug fixed in one project is not fixed anywhere else until the same migration has run there. Hosting is billed per project, so the cost of running the product is a per-clinic number, and it does not fall as clinics are added in the way a shared platform's cost does.

The benefit is the one the apartment block cannot offer. A policy mistake in one clinic's database cannot expose another clinic's patients, because the other clinic is not there. The blast radius of any bug, whether in a policy, a function or a cache, is one practice. For a vendor whose customers will ask "where exactly is my data, and who else is in there?", the silo gives an answer that needs no explanation of SQL.

## Why the blast radius is not theoretical

Pooled systems fail in a particular way, and the clearest public example did not involve a database at all. On 20 March 2023 OpenAI took ChatGPT offline after some users saw titles from other users' conversation histories. The company's post-mortem traced it to a bug in an open-source Redis client library: under a spike in cancelled requests, a connection could return data belonging to a different user. OpenAI later said the same bug may have exposed payment-related details of 1.2 per cent of ChatGPT Plus subscribers active in a nine-hour window.

Nothing about that was specific to AI. It was a shared component, under load, returning the wrong tenant's data. In a clinic product the equivalent would be one practice's receptionist seeing another practice's appointment list. RLS is a strong lock against that, provided every table has a correct policy and nothing outside the database, a cache, an export, a search index, is allowed to short-cut it.

## What a clinic owner should take from this

Neither model is wrong. The silo buys isolation with operational repetition; the pool buys efficiency with a dependence on policies being complete and correct, forever. The useful question for a buyer is not "which model?" but "what are the walls made of, and who has tested them?"

For a pooled product, ask how many tables carry RLS, whether policies are tested automatically and whether administrators bypass them. For a siloed product, ask how upgrades reach every clinic and what the per-clinic cost does to the price. For both, ask where the data physically lives: Clinic Manager's own market research records a Ministry of Public Health expectation that health-insurance data be hosted inside Qatar, which hosted platforms without a Qatar region cannot meet on their own.

Clinic Manager's multi-clinic phase has not yet been built, and the product runs today for one clinic. Which model proves easier to run at 50 clinics is something its team cannot show yet, and nor can most of the vendors a clinic owner will meet. We intend to report on it when they can.
