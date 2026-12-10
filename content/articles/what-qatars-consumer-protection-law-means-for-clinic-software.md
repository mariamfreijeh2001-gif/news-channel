---
slug: what-qatars-consumer-protection-law-means-for-clinic-software
locale: en
title: What Qatar's consumer protection law means for clinic software
subtitle: "Law No. 8 of 2008 gives every consumer the right to a dated invoice and requires suppliers to use Arabic when issuing it. For a clinic, that turns the receipt printer into a compliance device, and the data behind it into a second legal question."
kicker: Explainer
excerpt: "Qatar's Law No. 8 of 2008 entitles consumers to a dated invoice and requires Arabic on it. The 2016 data law and a 2022 health-insurance directive give clinic billing software three legal jobs. How one Qatar-built EMR handles them."
kind: explainer
category: middle-east-gcc
tags: [qatar, consumer-protection, pdppl, clinic-billing, arabic]
authors: [editorial-desk]
companies: [clinic-manager]
disclosure: owned
disclosure_note: Clinic Manager, cited as an example, is built by a company in the group that owns this publication.
cover: null
status: draft
published_at: 2026-11-27T09:10:00+03:00
is_featured: false
is_editors_pick: false
seo_title: Qatar's consumer protection law and clinic software
seo_description: "Law 8/2008 requires a dated invoice in Arabic; the 2016 data law treats health data as special; a 2022 MoPH directive keeps insurance data in Qatar."
sources:
  - title: Law No. 8 of 2008 on Consumer Protection (English translation)
    url: https://alp.unescwa.org/sites/default/files/2021-09/Law%20no.%208%20of%202008%20on%20Consumer%20Protection_EN.pdf
    publisher: UN ESCWA Arab Legislation Portal
  - title: Qatar, Law No. 8 of 2008 on Consumer Protection (WIPO Lex record)
    url: https://www.wipo.int/wipolex/en/legislation/details/3569
    publisher: WIPO Lex
  - title: Consumer protection, Qatar (Arab Business Legislative Frameworks, 2023)
    url: https://unescwa.org/sites/default/files/inline-files/ABLF-2023-consumer-CP-Qatar-english.pdf
    publisher: UN ESCWA
  - title: Arabic must in invoices and purchase bills
    url: https://thepeninsulaqatar.com/article/11/10/2016/Arabic-must-in-invoices-and-purchase-bills
    publisher: The Peninsula
  - title: MEC reaps benefits of Arabisation initiative
    url: https://www.gulf-times.com/story/593335/MEC-reaps-benefits-of-Arabisation-initiative
    publisher: Gulf Times
  - title: Data Protection in Qatar (law overview)
    url: https://www.dlapiperdataprotection.com/index.html?c=QA&t=law
    publisher: DLA Piper
  - title: "Data Protection & Privacy 2026: Qatar, law and practice"
    url: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice
    publisher: Chambers and Partners
  - title: Qatar National Health Insurance, data management directive
    url: https://qhis.moph.gov.qa/documents/76932/124581/QNHI-DATA-MANAGEMENT-ENG.pdf
    publisher: Ministry of Public Health, Qatar
key_facts:
  - label: Consumer protection law in force since
    value: "24 July 2008"
    source: Law No. 8 of 2008, Article 30 (UN ESCWA translation)
  - label: Personal data law
    value: "Law No. 13 of 2016, effective 2017"
    source: DLA Piper, Data Protection in Qatar
  - label: Health insurance data directive
    value: "20 December 2022"
    source: Ministry of Public Health, QNHI data management directive
review_notes: |
  - Our reading of Law 8/2008 is from the UN ESCWA English translation; the article numbers for the Arabic requirement (7, 8 and 11) and the invoice right come from that text as summarised in our search. Have Qatari counsel confirm the article numbers against the Arabic original and the executive regulations before publication.
  - The law has been amended (Decree-Law No. 14 of 2011; Law No. 7 of 2018 per a consolidated version). We do not describe the amendments; confirm none changes the invoice or language provisions.
  - Sources disagree on which authority grants the permit for processing health data under Law 13/2016 (Chambers 2026 names MCIT for mainland processing; other sources name the NCGAA; a 2016 note names the then Ministry of Transport and Communications). The text says so. Confirm the current authority.
  - We did not verify the penalty amounts for violations and have not quoted any. Do not add fine figures without a primary source.
  - Clinic Manager's ICD-10-AM/ACHI and E-Jaza findings are from its internal market research of 11 October 2026 and are not independently verified here; they are mentioned only as the company's findings.
  - The Ministry responsible was the Ministry of Economy and Commerce at the time of the 2016 reports and is now the Ministry of Commerce and Industry; the text uses both carefully. Confirm.
---
Every receipt a clinic in Qatar prints is a legal document twice over. It is a record of a sale, which Law No. 8 of 2008 on Consumer Protection regulates. And it carries personal data about a patient, which Law No. 13 of 2016 regulates separately. If the clinic bills an insurer, a third rule applies to where that data may be stored. Clinic software that gets any of the three wrong does so on every transaction, which is why they are worth understanding before choosing a system rather than after.

This explainer sets out what each rule says, as far as public sources allow, and uses one Qatar-built product, Clinic Manager, developed by a company in this publication's group, to show what compliance looks like in software. It is not legal advice.

## The right to an invoice, in Arabic

Law No. 8 of 2008 was published in the Official Gazette on 24 July 2008 and, under its Article 30, took effect the same day. The English translation on the UN ESCWA legislation portal records the consumer's core entitlement: a dated invoice showing the commodity's type, price and quantity, together with any other information specified by the law's executive regulations. It also requires suppliers to use Arabic. Articles 7, 8 and 11 of the translation cover labelling and packaging, the issuing of invoices to consumers, and the description of goods, their prices and properties, with the possibility of providing another language alongside Arabic.

The requirement is old, but enforcement has been periodic. In 2012 Qatari newspapers reported that a rule requiring Arabic receipts "may spell trouble for retailers and shops". In 2016 the then Ministry of Economy and Commerce announced that Arabic was a must in invoices and purchase bills; the Gulf Times reported the ministry's view that suppliers had to use Arabic when issuing bills and other documents to consumers. Executive regulations exist to support enforcement, according to ESCWA's 2023 review of Qatar's consumer framework.

For a clinic the implication is specific. A visit is a service sold to a consumer. The receipt for it must be dated, must show what was sold and for how much, and must be in Arabic, with English permitted in addition. A system that prints an English-only receipt, or one that prints a receipt without a date, is producing a non-compliant document many times a day. The law has been amended since 2008, by a decree-law in 2011 and a further law in 2018, and the article numbering in any particular consolidated version may differ; the principle has not changed.

## Why this is a software problem

Most clinic software sold in the region was built for English-speaking markets and treats Arabic as a translation layer added to the interface. Arabic on a receipt is a different problem. The receipt is a printed, legally relevant document; its layout runs right to left; it must carry the same amounts, the same line items and the same date as the English version, and the two must not drift.

Clinic Manager's answer is to print every invoice and receipt in Arabic as a rule of the system rather than an option, while keeping the staff screens in English by an explicit decision. The product's public "Built for Qatar" list reads like a compliance checklist rather than a feature list: Qatari riyals and clinic time, Arabic on every receipt, an insurance split between the patient's co-pay and the insurer's share, every change audited, access enforced by the database.

The insurance split is the part that most often goes wrong in general-purpose billing software. A consumer paying a QAR 50 co-pay for a visit whose full price is QAR 300 is entitled to an invoice that shows what was sold and what they paid; the insurer's claim is a separate document. Software that can only produce one or the other produces a receipt that is either incomplete or misleading.

## The second law: health data is special

Law No. 13 of 2016 on the protection of personal data privacy came into effect in 2017 and is usually referred to as the PDPPL. Law-firm summaries agree on the structure: personal data must be processed lawfully and transparently, and data of a "special nature", which explicitly includes health, cannot be processed without prior permission from the competent authority.

Which authority is less settled in the public sources than one would expect. The 2026 Chambers practice guide names the Ministry of Communications and Information Technology for processing on the mainland and the Qatar Financial Centre's own data protection office within the QFC. Other summaries name the National Cyber Governance and Assurance Affairs division of the cyber security agency, which has issued regulatory guidelines on the law. A 2016 note from the law's introduction names the then Ministry of Transport and Communications. The practical lesson for a clinic is that the permit requirement is real and that the office to approach should be confirmed with counsel at the time.

For software, the PDPPL turns two design choices into legal ones. The first is access: who inside the clinic can see which record. A system that enforces access in the database, so that a doctor sees only their own patients, is making a claim a regulator can test. The second is retention and amendment: the law's principles of accuracy and security mean that records should be correctable without being silently rewritable, which is why audit trails appear in the same list as Arabic receipts.

## The third rule: insurance data stays in Qatar

On 20 December 2022 the Ministry of Public Health issued a data management directive under the national health insurance scheme. It states that entities storing health insurance data shall do so in electronic systems or cloud infrastructure hosted inside the State of Qatar; applies the same requirement to processing, whether on premises or in-country cloud; and requires every entity that stores, processes or exchanges such data to register with the Ministry and submit details of its data management, processing and exchange capabilities. The directive also defines secondary use, such as research and actuarial analysis, within the same framework.

That is a hosting requirement, and it reaches software directly. A clinic EMR whose database sits in a European or American region of a cloud provider is, for the insurance data it handles, in the wrong country. Clinic Manager's own market research of 11 October 2026 lists this finding alongside the Arabic-invoice rule and the PDPPL permit, and adds two the company has recorded but this publication has not independently verified: the use of the ICD-10-AM and ACHI coding standards, and the E-Jaza sick-leave system. Where exactly a Qatar-compliant clinic system should be hosted, given that not every cloud platform offers a Qatar region, is a question the company's documents raise and do not yet answer.

## What a clinic should ask a vendor

The three rules reduce to five questions. Does the system print a dated, itemised receipt in Arabic for every sale, with English as an addition rather than a substitute? Does it separate the patient's payment from the insurer's claim on that receipt? Does it restrict who can see a record, and can it show a regulator the rule? Does it record who changed what, without allowing the change to be hidden? And where, physically, is the database?

None of the three laws mentions software. All three are, in practice, enforced through it. What the executive regulations currently require on an invoice beyond type, price, quantity and date, and what penalties attach to getting it wrong, are details this publication has not verified from a primary source and does not state. A clinic owner should ask their lawyer those two questions; the five above they can ask their vendor today.
