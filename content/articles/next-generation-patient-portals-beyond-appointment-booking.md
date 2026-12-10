---
slug: next-generation-patient-portals-beyond-appointment-booking
locale: en
title: Next-generation patient portals go beyond appointment booking
subtitle: "In the United States three in five people now open their records online; in Qatar the public system's apps added radiology results this year. For a private clinic the harder question is what to expose, and what the law and the database let you expose safely."
kicker: Analysis
excerpt: "US data show three in five people use a patient portal and one in three download their records. Qatar's public apps show results. What comes next for private clinics, and why Clinic Manager keeps its portal switched off."
kind: analysis
category: healthcare-technology
tags: [patient-portals, interoperability, fhir, qatar]
authors: [editorial-desk]
companies: [clinic-manager]
disclosure: owned
disclosure_note: Clinic Manager is built by a company in the group that owns this publication.
cover:
  src: /images/companies/clinic-manager/feature-frontdesk.webp
  alt: The Clinic Manager front desk screen showing the day's appointments and walk-in queue
  caption: The front desk view in Clinic Manager, where bookings arrive today. The product's patient portal exists in code but is switched off for launch. Product website image.
  credit: Clinic Manager
  license: Company asset
status: draft
published_at: 2026-11-20T07:30:00+03:00
is_featured: false
is_editors_pick: false
seo_title: Patient portals beyond booking, what comes next
seo_description: "US portal use has reached three in five people and Qatar's public apps now show results. What a private clinic portal should offer next, and the rules that apply."
sources:
  - title: Individuals' Access and Use of Patient Portals and Smartphone Health Apps, 2022 (Data Brief 69)
    url: https://www.healthit.gov/sites/default/files/2023-10/DB69_IndividualsAccess-UsePatientPortals_508.pdf
    publisher: Office of the National Coordinator for Health IT (ASTP/ONC)
  - title: Individuals' access and use of patient portals and smartphone health apps, 2022
    url: https://healthit.gov/data/data-briefs/individuals-access-and-use-patient-portals-and-smartphone-health-apps-2022
    publisher: ASTP/ONC
  - title: Individuals' Access and Use of Patient Portals and Smartphone Health Apps, 2020 (HINTS consumer data brief)
    url: https://healthit.gov/sites/default/files/page/2021-09/HINTS_2020_Consumer_Data_Brief.pdf
    publisher: ASTP/ONC
  - title: ONC's Cures Act Final Rule
    url: https://www.healthit.gov/topic/oncs-cures-act-final-rule
    publisher: ASTP/ONC
  - title: HTI-1 Final Rule general overview fact sheet
    url: https://www.healthit.gov/sites/default/files/page/2023-12/HTI-1_Gen-Overview_factsheet_508.pdf
    publisher: ASTP/ONC
  - title: HMC introduces new digital services on its Lbaih mobile application
    url: https://hamad.qa/EN/news/2026/July/Pages/HMC-Introduces-New-Digital-Services-on-Its-Lbaih-Mobile-Application.aspx
    publisher: Hamad Medical Corporation
  - title: HMC launches Lbaih app to facilitate access to medical services
    url: https://qna.org.qa/en/News-Area/News/2025-7/20/hmc-launches-lbaih-app-to-facilitate-access-to-medical-services
    publisher: Qatar News Agency
  - title: E-Services (Nar'aakom)
    url: https://www.phcc.gov.qa/en/E-Services
    publisher: Primary Health Care Corporation, Qatar
key_facts:
  - label: US individuals offered and accessing their online record or portal, 2022
    value: "About 3 in 5"
    source: ASTP/ONC Data Brief 69, 2022 HINTS data
  - label: Portal users who downloaded their health information, 2022
    value: "About 1 in 3"
    source: ASTP/ONC Data Brief 69
  - label: Portal users who sent records electronically to a third party, 2022
    value: "About 1 in 5"
    source: ASTP/ONC Data Brief 69
review_notes: |
  - Confirm with the Clinic Manager team that the patient portal is still "off for launch" and what it would show if switched on (appointments only? results? invoices?). The feature inventory of 20 September 2026 is our only source.
  - Confirm the FHIR and C-CDA export edge functions exist in the current build and whether any have been exercised with a real recipient.
  - HMC's Lbaih and PHCC's Nar'aakom facts come from HMC's July 2026 news page, a QNA report of July 2025 and the PHCC e-services page. Verify the Tawtheeq/QID requirement wording against the PHCC page before publication.
  - The ONC 2024 brief reportedly shows proxy access rising to 51 per cent; we could not open the PDF and have not used it. If the editor wants that figure, verify it first.
  - Request a short comment from the Clinic Manager owner on why the portal is off: legal review, PDPPL permit, or product priority?
---
A patient at one of Hamad Medical Corporation's hospitals in Doha can, since July 2026, open the Lbaih app and read the radiology report from any HMC hospital in the Medical File section. The same update added appointment confirmation within 48 hours. A year earlier, when HMC launched Lbaih, the app's job was narrower: view appointments, ask to reschedule or cancel them, and reach the medical file. Qatar's primary care network has its own app, Nar'aakom, through which a resident can apply for a health card for themselves or a dependant and see upcoming appointments, after signing in through the national authentication system.

That progression, from booking to records to results, is the shape of the patient portal story everywhere. It is a story that is mostly told about hospitals and public systems. Private clinics, which handle most outpatient visits in Qatar and nearly all dental care in Lebanon, are further behind, and the reasons are more interesting than inertia.

## What the US numbers say about demand

The best longitudinal data on portals come from the United States, where the national health IT office surveys individuals every year. In 2020, 59 per cent of people had been offered a portal and 38 per cent had used one. By 2022, about three in four had been offered online access to their records by a provider or insurer, a 24 per cent rise on 2020, and about three in five had been offered access and used it.

The more revealing figures are about what people did once inside. About one in three portal users downloaded their health information. About one in five sent it electronically to a third party. In other words, a sizeable minority treat the portal not as a window but as a door: a way to take their record somewhere else, to a specialist, a second opinion, or another app.

That behaviour did not emerge on its own. The 21st Century Cures Act final rule, issued by the Office of the National Coordinator in 2020, required certified health IT to offer a standards-based interface so that patients can retrieve their core data, and adopted HL7 FHIR Release 4 as the standard for it. It also defined "information blocking", with eight exceptions, so that withholding a patient's data became a regulated act rather than a vendor's commercial choice. A 2024 update, HTI-1, moved the API standard forward again. US portal adoption is, to a large degree, a regulatory result.

## Booking is the easy part

Appointment booking is the feature every clinic starts with, because it is the one with the clearest payback: fewer phone calls, fewer no-shows if a reminder is attached. It is also the least sensitive. An appointment slot reveals little, and if a booking page leaks it, the harm is small.

Everything after booking is harder for the same reason it is valuable. Results, prescriptions, invoices, clinical notes and treatment plans are the record. Showing them to the patient means deciding who the patient is (identity), who else may see them (a parent, a spouse, a guardian), what happens when a result is abnormal and the doctor has not yet called, and whether the clinic is allowed to put this data on a public-facing page at all. In Qatar, health data is a "special nature" category under the personal data law, and a clinic's legal position on exposing it online is a question for counsel, not for a product team.

The public apps show how these problems get solved at scale: identity is delegated to the state (Nar'aakom and Lbaih both sign people in through the national authentication system), dependants are modelled explicitly, and results are released with a lag that gives the clinician time to act. A private clinic has none of those mechanisms by default.

## What Clinic Manager has built, and switched off

Clinic Manager, the outpatient electronic medical record (EMR) built for a private clinic in Qatar by a company in this publication's group, is a useful case because its portal exists and is deliberately not in use. The product's feature inventory from September 2026 lists a patient portal with the note "off for launch". The same codebase has export functions for FHIR and C-CDA, the two document and API standards that US regulation leans on, so the data can in principle leave in a form another system can read.

Why keep a finished feature dark? The company has not published its reasons, and we have asked. The product's own documentation gives a plausible shape to the answer. The system runs on a database where access is enforced by row-level security (RLS), a Postgres feature that applies a rule to every query so that, for example, a doctor sees only their own patients. A patient portal introduces a new class of user, the patient, with a different set of rules: see my own record, my dependants' records, nothing else. Every table the portal touches needs a policy written for that user, tested, and reviewed. That is engineering work with a legal prerequisite, because the clinic has to decide what the patient may see before anyone writes the rule.

> The portal that matters is the one whose access rules a lawyer and a database engineer have both signed.

There is also the question of what the patient would see. Clinic Manager prints every invoice and receipt in Arabic because Qatar's consumer protection law requires it; its staff screens are English-only by decision. A portal would be the first part of the system a patient reads directly, and the language choice is not trivial in a country where most patients are not native Arabic speakers and the law still expects Arabic on the receipt.

## What a next-generation portal does

Taking the US behaviour data and the Qatari public apps together, the next generation of private-clinic portals looks less like a website and more like a set of promises.

The first is portability: the patient can take their record away in a standard form. FHIR for data and C-CDA or PDF for documents is the pattern that regulation has settled on in the US, and it is the one Qatar's public providers will need if patients are to move between HMC, primary care and private clinics without carrying paper.

The second is proxy access done properly. The public apps model dependants because families, not individuals, are the unit of care in the region. A private portal that cannot represent a parent booking for a child, or an adult child managing a parent's appointments, will be worked around with shared passwords, which is worse than no portal.

The third is a results policy. Showing a laboratory result to a patient before the doctor has seen it is a clinical decision disguised as a feature flag. The US experience with immediate release under the Cures Act has been debated for years; a clinic should decide its rule before switching the screen on.

The fourth, and least glamorous, is auditability. If the portal shows a record, the system should be able to say who viewed what and when, including the patient. Clinic Manager's documentation says every change is audited; the portal would need the same for reads.

## What is not yet known

We could not find published data on portal adoption in Qatar's private sector or in Lebanon, and neither HMC nor PHCC publishes user numbers for Lbaih or Nar'aakom in the sources we found. Whether Qatar will require private providers to offer patient access in the way the US does is not something any regulation we could verify addresses. And Clinic Manager's portal remains a feature in code; whether it ships, and in what language, is the company's decision to announce.

What is clear from the US figures is that once patients are given a door, a third of them walk through it with their data. Clinics that build the portal as a booking page and stop there will have answered the easy question and left the valuable one for someone else.
