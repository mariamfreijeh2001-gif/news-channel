---
slug: nothing-deleted-silently-why-medical-software-needs-an-audit-trail
locale: en
title: "Nothing deleted silently: why medical software needs an audit trail"
subtitle: "US law requires systems holding health data to record and examine activity; EU law requires accuracy and integrity; Qatar treats health data as special. Clinic Manager, built by our publisher's group, answers with a rule enforced in the database: every change is audited."
kicker: Explainer
excerpt: "A medical record that can be quietly edited is not a record. US rules require activity logs, certification demands forensic reconstruction, and EU and Qatari law demand accuracy and integrity. How archive-not-delete, voided invoices and addenda meet those rules."
kind: explainer
category: healthcare-technology
tags: [audit-trails, electronic-medical-records, data-integrity, clinic-billing]
authors: [editorial-desk]
companies: [clinic-manager]
disclosure: owned
disclosure_note: Clinic Manager is built by the publisher's group, which owns this publication.
cover: null
status: draft
published_at: 2026-12-01T07:30:00+03:00
is_featured: false
is_editors_pick: false
seo_title: Why medical software needs an audit trail
seo_description: "HIPAA audit controls, ONC's forensic-reconstruction standard, GDPR integrity and Qatar's data law: why a medical record must keep every change, and how."
sources:
  - title: "Understanding the importance of audit controls (OCR cybersecurity newsletter, January 2017)"
    url: https://www.hhs.gov/sites/default/files/january-2017-cyber-newsletter.pdf
    publisher: US Department of Health and Human Services, Office for Civil Rights
  - title: "Auditable events and tamper-resistance, 170.315(d)(2) (test method)"
    url: https://healthit.gov/test-method/auditable-events-and-tamper-resistance
    publisher: ASTP/ONC
  - title: "170.315(d)(2) Auditable events and tamper-resistance (certification companion guide)"
    url: https://www.healthit.gov/sites/default/files/170%20315%28d%29%282%29%20Auditable%20Events%20and%20Tamper-resistance.pdf
    publisher: ASTP/ONC
  - title: "Regulation (EU) 2016/679, Article 5: Principles relating to processing of personal data"
    url: https://www.legislation.gov.uk/eur/2016/679/article/5/adopted/data.html
    publisher: legislation.gov.uk (retained EU law text)
  - title: What are the principles of the GDPR?
    url: https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/principles-gdpr
    publisher: European Commission
  - title: Data Protection in Qatar (law overview)
    url: https://www.dlapiperdataprotection.com/index.html?c=QA&t=law
    publisher: DLA Piper
key_facts:
  - label: HIPAA Security Rule provision on audit controls
    value: "45 CFR 164.312(b)"
    source: HHS Office for Civil Rights, January 2017 newsletter
  - label: Audit log standard referenced by US health IT certification
    value: "ASTM E2147-18"
    source: ASTP/ONC test method for 170.315(d)(2)
  - label: Database triggers in Clinic Manager
    value: "295"
    source: Clinic Manager architecture document, 30 August 2026 (company inventory)
review_notes: |
  - We have not quoted the regulatory text of 45 CFR 164.312(b) verbatim; the description relies on the HHS OCR newsletter. Check against eCFR before publication.
  - Claims about ONC (d)(2) are from ONC's test method page and companion guide as summarised in our search ("forensic reconstruction of events"; ASTM E2147-18 via 170.210(h)). We did not verify third-party claims that audit entries may never be edited; the text does not make them.
  - Confirm with the Clinic Manager team what the audit log actually records (who, what, when, before/after values?) and whether the log itself is protected from edits. The inventory says only "every change is audited" and 295 triggers.
  - Confirm whether Clinic Manager archives rather than deletes patients, and how it handles a wrong receipt (void, credit note or reversal); the text does not claim either until confirmed.
  - The product is not in use by a real clinic beyond the one it was built for; the text describes a design, not operating records.
---
A patient's record says they were told about a risk before a procedure. The patient says they were not. The note in the system is dated the day of the procedure. The only question that matters is whether the note was written that day, or afterwards, and the only thing that can answer it is the software.

That scenario is why medical software is not allowed to behave like a word processor. A document can be edited; a record can only be added to. Every mature regulatory regime for health data says a version of this, and Clinic Manager, the outpatient clinic electronic medical record built for Qatar by the publisher's group, states the principle on its public site in four words: "every change is audited". This explainer sets out what the rules require and what the rule looks like in software.

## What the law requires

The most explicit source is American. The HIPAA Security Rule, at 45 CFR 164.312(b), requires covered entities to implement hardware, software or procedural mechanisms that record and examine activity in information systems that contain or use electronic protected health information. The Office for Civil Rights, which enforces the rule, said in a January 2017 newsletter that the regulation does not specify what an audit log must contain or how often it should be reviewed, leaving that to the entity's risk analysis, but that recording the activity and reviewing the logs is a requirement, not a recommendation.

US certification of health IT goes further. The criterion at 170.315(d)(2), "auditable events and tamper-resistance", is described by the national health IT office as requiring that a user be able to produce a forensic reconstruction of events in the case of a security incident. Its content requirements point to a published standard, ASTM E2147-18, a specification for audit and disclosure logs in health information systems. The word "tamper-resistance" in the title is the point: the log must be able to show if it has itself been altered outside the intended process.

European law frames the same obligation as a principle rather than a mechanism. Article 5 of the General Data Protection Regulation requires personal data to be accurate and, where necessary, kept up to date, with inaccurate data erased or rectified without delay; to be processed in a way that ensures integrity and confidentiality, including protection against accidental loss, destruction or damage; and, under Article 5(2), the controller must be able to demonstrate compliance. A record that can be silently rewritten satisfies none of those three.

Qatar's Law No. 13 of 2016 on personal data privacy treats health data as a category of special nature requiring prior permission to process, and law-firm summaries describe its principles in similar terms of lawfulness, accuracy and security. The practical consequence for a clinic is the same in all three jurisdictions: it must be able to show what the record said, when, and who changed it.

## Why deletion is the problem

Deletion is the one operation that destroys the ability to answer that question. If a note is deleted, there is no note to compare with. If an invoice is deleted, the sequence of invoice numbers has a gap that an auditor will ask about. If a patient is deleted, every record that pointed to them is orphaned.

Software designers have known this for decades, and the solutions are standard. Records are archived rather than deleted: they are hidden from everyday screens but remain in the database. Financial documents are voided or reversed rather than removed: a wrong invoice is cancelled by a credit note that references it, so the sum of the ledger still adds up and the numbering has no gaps. Clinical notes, once signed, are amended by addendum: a new entry, dated and attributed, that corrects the old one without replacing it. And every one of these operations is written to a log that the person doing it cannot edit.

> The test of a medical record system is not whether it stores the truth but whether it can prove what it stored, and when.

## How one product applies it

Clinic Manager, built for a clinic in Qatar, implements the principle in the database rather than in the application. Its architecture document of 30 August 2026 records 295 database triggers, the mechanism Postgres uses to run code automatically when a row changes; much of an audit trail in such a system is triggers writing to a log table that the application cannot bypass. Receipts are numbered. The cash till requires a second person to review the close. Access is enforced by row-level security (RLS) on 166 of 167 tables, so the log can say not only who changed a record but that they were permitted to see it.

Putting the rule in triggers rather than in application code has one consequence worth spelling out. An application can be bypassed: a developer with database access, a reporting tool, an import script, can all change a row without going through the screens. A trigger runs whenever the row changes, whoever changed it and however. That is why the number of triggers is a more useful clue to a vendor's seriousness about auditing than any sentence in a brochure, though it is only a clue.

The product has not yet run at a clinic other than the one it was built for, and the inventory on which this piece relies records a design rather than operating history. What the audit log actually captures, whether it stores the value before and after a change, and whether the log table is protected from edits by administrators, are questions this publication has put to the team. "Every change is audited" is a claim about intent until a regulator or an auditor has read the log.

## What a clinic should look for

The questions for a vendor follow from the rules. Can a record be deleted, and if so by whom, and is the deletion itself logged? Can a signed note be edited after signing, or only amended? Do invoice numbers have gaps, and if an invoice is cancelled, what document proves it? Who can read the audit log, and can anyone change it? Can the system produce, for a given patient, the full history of their record with dates and user names, in a form a lawyer could read?

A system that answers all five well may still have other faults. A system that cannot answer them is not a medical record. It is a document, and documents can be rewritten.
