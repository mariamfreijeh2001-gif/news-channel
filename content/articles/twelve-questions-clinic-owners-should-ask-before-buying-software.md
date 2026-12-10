---
slug: twelve-questions-clinic-owners-should-ask-before-buying-software
locale: en
title: Twelve questions clinic owners should ask before buying software
subtitle: "Demos show screens. These questions show what is underneath them: where the data lives, who can read it, what leaves with you if you cancel, and what the law in your country already requires."
kicker: Buying guide
excerpt: A practical checklist for clinic owners evaluating practice management or medical records software, written for Qatar and the wider Gulf, with the regulatory requirements behind each question.
kind: explainer
category: healthcare-technology
tags: [buying-guide, clinic-software, healthcare-data, qatar]
authors: [editorial-desk]
companies: []
disclosure: none
disclosure_note: Companies in the group that owns this publication build clinic software. This guide names no products and was written to apply to any vendor, including theirs.
cover: null
status: draft
published_at: 2026-12-31T08:00:00+03:00
is_featured: false
is_editors_pick: true
seo_title: 12 questions to ask before buying clinic software
seo_description: "A clinic owner's checklist for choosing practice software in Qatar and the Gulf: data residency, access control, audit trails, Arabic invoices and data export."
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
  - title: 45 CFR 164.312, Technical safeguards
    url: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312
    publisher: US Electronic Code of Federal Regulations
  - title: Regulation (EU) 2016/679, Article 9, Processing of special categories of personal data
    url: https://www.legislation.gov.uk/eur/2016/679/article/9/adopted
    publisher: legislation.gov.uk
  - title: FHIR overview
    url: https://www.hl7.org/fhir/overview.html
    publisher: HL7 International
  - title: Row Security Policies (PostgreSQL documentation)
    url: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
    publisher: PostgreSQL Global Development Group
key_facts:
  - label: Health data under Qatar's PDPPL (Law No. 13 of 2016)
    value: Special-nature data; prior approval generally required to process
    source: Chambers and Partners, Data Protection & Privacy 2026, Qatar
  - label: Audit controls under the HIPAA Security Rule
    value: Required (45 CFR 164.312(b))
    source: US eCFR
review_notes: |
  - Confirm with Qatari counsel which body currently issues the health-data permit under the PDPPL (sources name the MCIT's Compliance and Data Protection Department and the NCSA for enforcement) before publishing question 2 as written.
  - The MoPH insurance-data directive requires registration with the ministry for entities that store or exchange health-insurance data; confirm it applies to private clinic software vendors, not only insurers and TPAs.
  - Law No. 8 of 2008 article numbers differ between press reports; verify against the consolidated text.
  - Would benefit from one quote from a clinic owner who switched vendors, on what the export actually contained.
---
A clinic owner in Doha sits through a software demonstration. The screens are handsome, the salesperson is fluent, the price is reasonable. Six months later the clinic wants to leave and discovers that its patient records come back as a 40-page PDF per patient, that the vendor's support staff could read every chart all along, and that the receipts it has been printing were in English only, which the Ministry of Economy and Commerce does not accept.

None of that was visible in the demo. All of it could have been found with questions. Here are 12, with the reasons behind them.

## 1. Where, physically, is our data stored?

Ask for a country, not a brand. Qatar's Ministry of Public Health directive on health-insurance data requires entities that store, process or exchange such data to register with the ministry and report their data-handling capabilities, and the Chambers and Partners guide to Qatar's data protection regime notes that cross-border transfers carry their own conditions. A vendor on a global cloud platform may have no region in Qatar at all. "Somewhere in Europe" is an answer that should prompt a follow-up: under which contract, and what happens if the regulator asks?

## 2. Do you hold, or will you help us hold, the health-data permit?

Qatar's Personal Data Privacy Protection Law, Law No. 13 of 2016, treats health data as data of a "special nature". Processing it is generally prohibited without prior approval from the regulator. The obligation sits with the clinic as the data controller, but a vendor that has been through the process before will know what the application looks like. One that has never heard of it is telling you something.

## 3. Who at your company can read our patient records?

Every vendor has administrators. The question is whether their access is by design or by default. In Postgres, the database many modern products run on, the documentation states that table owners "normally bypass row security" and superusers always do. Ask whether support staff connect with that kind of role, whether a patient-level read by staff is logged, and whether you would be told.

## 4. Is every change recorded, and can we see the record?

The US HIPAA Security Rule, which does not apply in Qatar but is the most widely copied standard, lists audit controls that "record and examine" system activity as a required safeguard, not an optional one. Ask to see the audit log for a test patient: who opened the record, who changed the diagnosis, when, from where. If the answer is "we can pull that from the server logs if needed", the log is not a feature.

## 5. Can anything be deleted silently?

Related, and more specific. Ask what happens when a receptionist deletes an appointment, an accountant voids an invoice or a doctor corrects a note. Good systems archive rather than delete, void rather than erase and amend notes with dated addenda. A system that offers a plain "Delete" button on a clinical note is a system in which the medical record can be rewritten.

## 6. Are invoices and receipts in Arabic?

In Qatar this is not optional. Law No. 8 of 2008 on consumer protection requires suppliers to issue invoices to consumers in Arabic, with another language permitted alongside; the ministry has said it will not tolerate violations. A vendor built abroad will often answer "we support Arabic" meaning that the interface can be translated. Ask to print a receipt.

## 7. How does the system handle the clinic's time zone and weekend?

One recurring class of scheduling bug is a date computed on the user's laptop clock rather than the clinic's. Ask whether appointments are stored in the clinic's time zone, what happens when a doctor logs in from abroad, and whether Friday is treated as the weekend. These are five-minute tests in a trial account.

## 8. What arrives if we cancel?

The most important question, asked least. Ask for a sample export before you sign. The useful answer is structured data: CSV files for patients, appointments and invoices at minimum, and ideally clinical content in HL7 FHIR, the standard for exchanging healthcare information that most national systems now speak. A folder of PDFs is a receipt, not a record. Ask also how long after cancellation the export is available and whether it costs extra.

## 9. Which standards and codes does it use?

Ask whether diagnoses are coded, and in what. Ask whether the system can produce FHIR resources, and whether it has ever connected to a national exchange. The point is less the acronym than whether the vendor has thought about the day your data must talk to someone else's system, an insurer, a lab, a hospital, a ministry.

## 10. How is access limited between staff?

Can a receptionist read clinical notes? Can a dentist see another dentist's patients? Can the accountant see diagnoses? Ask the vendor to show the rule, not describe it. Products that enforce access in the database can usually print the policy; products that enforce it in the screen usually cannot.

## 11. What is the price in three years?

Ask for the monthly price, the per-user or per-doctor price, the setup fee, the price of each optional module and the price of the export in question 8. Ask what happens to the price when a founding discount ends. Ask in your currency. A vendor that cannot answer in riyals for a Qatari clinic has not yet sold to one.

## 12. Who else is using it, and may we call them?

A reference call is worth more than a case study. If the vendor has no reference customers, that is not disqualifying for a new product, but it should be said plainly, and the price should reflect it. A vendor who claims customers but cannot produce one is a different matter.

## What the answers tell you

No vendor will answer all 12 perfectly, and a clinic owner should not expect it. What the questions reveal is whether the vendor has thought about the clinic's obligations, the Arabic receipt, the permit, the audit log, the export, or only about the clinic's workflows. The first kind of vendor is building for Qatar. The second is selling in it.

The regulatory ground is also moving: guidance on Qatar's health-data permit and the ministry's data directives has been revised in recent years and will be again. A contract that is compliant now should be re-read when the rules change, and a vendor who tells you when they do is worth keeping.
