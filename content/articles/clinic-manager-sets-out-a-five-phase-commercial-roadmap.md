---
slug: clinic-manager-sets-out-a-five-phase-commercial-roadmap
locale: en
title: Clinic Manager sets out a five-phase commercial roadmap
subtitle: The Qatar clinic EMR, built so far for one private practice, has published an internal plan from stabilising that clinic to selling to many, with riyal pricing approved for its website on 14 October 2026.
kicker: Company news
excerpt: Clinic Manager, an outpatient clinic EMR built for Qatar, has a roadmap in five phases from one clinic to a multi-clinic product, with pricing in riyals approved for its site. No paying clinic has been announced.
kind: company_news
category: company-news
tags: [roadmap, clinic-software, qatar, company-news]
authors: [editorial-desk]
companies: [clinic-manager]
disclosure: owned
disclosure_note: Clinic Manager is built by a company in the group that owns this publication.
cover:
  src: /images/companies/clinic-manager/hero-home.webp
  alt: The Clinic Manager home board for a clinic front desk, as shown on the product website
  caption: The home board as presented on the Clinic Manager product website.
  credit: Clinic Manager
  license: Company asset
status: draft
published_at: 2027-01-05T08:00:00+03:00
is_featured: false
is_editors_pick: false
seo_title: Clinic Manager sets out five-phase commercial roadmap
seo_description: "Clinic Manager, the Qatar outpatient clinic EMR, has a five-phase plan from one clinic to a multi-clinic product, with QAR pricing approved for its website."
sources:
  - title: Data Protection & Privacy 2026, Qatar; law and practice
    url: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice
    publisher: Chambers and Partners
  - title: Arabic must in invoices and purchase bills
    url: https://thepeninsulaqatar.com/article/11/10/2016/Arabic-must-in-invoices-and-purchase-bills
    publisher: The Peninsula
  - title: Qatar National Health Insurance, data management directive
    url: https://qhis.moph.gov.qa/documents/76932/124581/QNHI-DATA-MANAGEMENT-ENG.pdf
    publisher: Ministry of Public Health, Qatar
key_facts:
  - label: Roadmap phases
    value: Five (A to E)
    source: Clinic Manager commercial roadmap, 12 October 2026 (company inventory)
  - label: Starter tier, monthly, VAT excluded
    value: QAR 490
    source: Owner-approved pricing for the product website, 14 October 2026 (company inventory)
  - label: Tables with row-level security
    value: "166 of 167"
    source: Clinic Manager architecture document, 30 August 2026 (company inventory)
review_notes: |
  - Pricing (QAR 490/990/1,790 a month; founding price 50 per cent off yearly for the first 15 clinics, locked 36 months) is owner-approved for the product website; the company profile asks that it be confirmed before quoting in editorial. Confirm, or cut the pricing paragraph.
  - The owning legal entity for Clinic Manager is not stated in the repository; the disclosure sentence is deliberately generic. Confirm wording.
  - The product name and domain are open items in the roadmap ("Product name, domain, pricing, DPA and terms"); confirm the name on the day of publication.
  - "Avenir clinic - West bay" is the demo organisation per the roadmap; confirm it is not also a real customer before any reference to it.
  - The roadmap, architecture and pricing documents are internal; confirm the owner consents to their contents being reported.
---
Clinic Manager, an electronic medical record (EMR) built for outpatient clinics in Qatar, has an internal commercial roadmap in five phases that takes it from the single private clinic it was written for to a product sold to many. The plan is dated 12 October 2026; pricing in Qatari riyals for the product's website was approved by the owner two days later, on 14 October.

Clinic Manager is built by a company in the group that owns this publication.

## The five phases

Phase A stabilises the one clinic the system already runs for. Phase B makes the product pilot-ready, estimated at four to eight weeks. Phase C builds multi-clinic infrastructure, estimated at six to 10 weeks, so that several clinics can run on one platform, each kept apart by the database's row-level security. Phase D covers the website and "organisation integration", described in the roadmap as "the product under its own name". Phase E is commercial operations.

The roadmap states that the existing installation is "the first commercial organisation" and the demonstration environment, and that its data "must remain synthetic". Every real clinic, including the original one, is to be provisioned fresh. A separate control plane for organisations, plans, subscriptions and demo requests, holding "no patient data, ever", and an owner console exist in the code; the company's own inventory notes the control plane "has not been applied anywhere yet".

## Pricing approved for the website

Three tiers were approved on 14 October 2026, all in riyals and excluding VAT. Starter is QAR 490 a month, or QAR 4,900 a year, for two doctors and six staff. Clinic is QAR 990 a month, or QAR 9,900 a year, for five doctors, 15 staff and 100 GB of storage. Group is QAR 1,790 a month, or QAR 17,900 a year, for 10 doctors, 40 staff and 250 GB. Extra doctors are QAR 150, 140 or 120 a month depending on tier. A founding price of 50 per cent off the yearly rate, locked for 36 months, is reserved for the first 15 clinics, and one-time setup is "up to QAR 500, confirmed after your demo".

The company's pricing research benchmarked Ooredoo's CloudClinik at QR 899 a month at its 2017 launch, Clinicea at USD 59–89 per practitioner and Insta HMS at USD 40 per user.

## Built for Qatar's rules

The product runs on Asia/Qatar time, bills in riyals, treats Friday as the weekend and prints every invoice and receipt in Arabic, as Qatar's Consumer Protection Law, Law No. 8 of 2008, requires. Its market research, dated 11 October 2026, also records the Personal Data Privacy Protection Law's permit requirement for health data, a Ministry of Public Health expectation that health-insurance data be hosted inside Qatar, and the ministry's ICD-10-AM coding standard. The Chambers and Partners guide to Qatar's data protection regime confirms that health data is treated as special-nature data generally requiring prior approval to process.

Access is enforced in the database: the August 2026 architecture document records 167 tables with row-level security on 166 of them, and the product site promises that doctors see only their own patients and that every change is audited.

## What has not been announced

No paying clinic has been named. The product name and domain are listed in the roadmap as open items, together with the data-processing agreement and terms. The company has not given dates for Phases B to E beyond the week ranges above. We will report the first named clinic when there is one.
