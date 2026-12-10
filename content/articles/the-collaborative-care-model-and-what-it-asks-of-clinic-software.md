---
slug: the-collaborative-care-model-and-what-it-asks-of-clinic-software
locale: en
title: The Collaborative Care Model and what it asks of clinic software
subtitle: "Seventy-nine randomised trials and 24,308 patients say that treating depression inside a general clinic with a care manager and a consulting psychiatrist works. The software has to track a population, measure to a target and let a team share a patient. Most clinic systems cannot."
kicker: Explainer
excerpt: "Collaborative Care has one of the strongest evidence bases in mental health: 79 randomised trials in the 2012 Cochrane review. It makes unusual demands of an EMR: a registry, measurement to target and shared patients. How Clinic Manager approaches them."
kind: explainer
category: healthcare-technology
tags: [mental-health, collaborative-care, electronic-medical-records, primary-care]
authors: [editorial-desk]
companies: [clinic-manager]
disclosure: owned
disclosure_note: Clinic Manager, discussed as an example, is built by a company in the group that owns this publication.
cover: null
status: draft
published_at: 2026-12-02T09:10:00+03:00
is_featured: false
is_editors_pick: false
seo_title: The Collaborative Care Model and clinic software
seo_description: "79 trials and 24,308 patients back Collaborative Care for depression in primary care. What the model asks of an EMR: a registry, measurement and shared patients."
sources:
  - title: "The Origins of Collaborative Care: From Research to Revolution"
    url: https://aims.uw.edu/the-origins-of-collaborative-care-from-research-to-revolution/
    publisher: AIMS Center, University of Washington
  - title: Lessons learned from 20 years of Collaborative Care implementation
    url: https://aims.uw.edu/lessons-learned-from-20-years-of-collaborative-care-implementation
    publisher: AIMS Center, University of Washington
  - title: Collaborative Care
    url: https://ictp.uw.edu/collaborative-care
    publisher: University of Washington, Integrated Care Training Program
  - title: Collaborative care for depression and anxiety problems (Cochrane review, 2012)
    url: https://pubmed.ncbi.nlm.nih.gov/23076925/
    publisher: Cochrane Database of Systematic Reviews (via PubMed)
  - title: Collaborative care for people with depression and anxiety (plain-language summary)
    url: https://www.cochrane.org/evidence/CD006525_collaborative-care-people-depression-and-anxiety
    publisher: Cochrane
  - title: Collaborative Care for Depression and Anxiety (Cochrane for Clinicians)
    url: https://www.aafp.org/afp/2014/0401/p524
    publisher: American Family Physician
  - title: "Collaborative care management of late-life depression in the primary care setting: a randomized controlled trial (IMPACT)"
    url: https://pubmed.ncbi.nlm.nih.gov/12472325
    publisher: JAMA, 2002 (via PubMed)
  - title: "Collaborative Care in real-world settings (Health Affairs, 2020)"
    url: https://www.healthaffairs.org/doi/pdf/10.1377/hlthaff.2019.01714
    publisher: Health Affairs
key_facts:
  - label: Randomised trials in the 2012 Cochrane review
    value: "79 (24,308 patients)"
    source: Archer et al., Cochrane Database of Systematic Reviews, 2012
  - label: IMPACT trial, patients with a 50 per cent or greater fall in depressive symptoms at 12 months
    value: "45% vs 19%"
    source: Unützer et al., JAMA 2002
  - label: Randomised trials cited by the AIMS Center
    value: "Over 90"
    source: AIMS Center, "The Origins of Collaborative Care"
review_notes: |
  - The description of the model's components (treating clinician, care manager, consulting psychiatrist, registry, measurement to target) is the standard AIMS Center description; verify the exact wording against the AIMS "principles of Collaborative Care" page, which we did not open.
  - Trial counts differ by source: AIMS history page "over 90", AIMS flyer "over 80", Cochrane 2012 "79". The text reports all and attributes each. Clinic Manager's blueprint says "backed by 90+ RCTs", consistent with AIMS.
  - The Cochrane review has a later version (2021 issue cited on cochrane.org); we quote the 2012 figures and say so. If the editor prefers current figures, check the latest CD006525.
  - Ask the Clinic Manager team how the care-team sharing of patients reconciles with the "doctors see only their own patients" access rule, and what outcome measures the programme records (PHQ-9? GAD-7?). The inventory does not say.
  - We have no verified Qatar- or Lebanon-specific data on depression prevalence or treatment gap and have not stated any.
---
In 2002 the Journal of the American Medical Association published the results of a trial called IMPACT. It had enrolled 1,801 adults aged 60 or over with depression across 18 primary care clinics in the United States and randomised them to usual care or to a model in which a care manager, supervised by a consulting psychiatrist, worked alongside the patient's own doctor. At 12 months, 45 per cent of the intervention group had at least a 50 per cent reduction in depressive symptoms, against 19 per cent of those in usual care. The additional cost averaged USD 553 per patient for the year.

That model is the Collaborative Care Model, usually shortened to CoCM, and the AIMS Center at the University of Washington, which grew out of the research, now cites more than 90 randomised trials behind it. A 2012 Cochrane review pooled 79 of them, covering 24,308 patients. Clinic Manager, an outpatient electronic medical record (EMR) built for a private clinic in Qatar by a company in this publication's group, has a mental-health programme built on it. That is an unusual thing to find in general clinic software, and it is worth explaining why, and what the model demands of a system that claims to support it.

## What the model is

Collaborative Care is not a therapy. It is a way of organising a clinic. Its origin, as the AIMS Center tells it, was research by Wayne Katon at the University of Washington in the 1990s, which found that depression in primary care was common, under-treated and badly followed up, and that adding a specialist referral did not fix it because most patients never went.

The model keeps the patient in the general clinic and brings the specialism to them. The treating clinician, usually a family doctor, remains responsible. A behavioural health care manager, often a nurse, psychologist or social worker, follows the patient closely between visits. A consulting psychiatrist reviews the caseload with the care manager, typically without seeing most patients directly, and advises on treatment changes. Two further elements make it work. The team keeps a registry of every patient in the programme, so that nobody is lost between appointments. And treatment is measured with a standard symptom scale at every contact and adjusted until the patient reaches a target, rather than continued unchanged because nobody asked.

The Cochrane review summarised the result: collaborative care outperformed usual care for depression in the short term, with a standardised mean difference of 0.34 at up to six months, improved anxiety for up to two years, increased the proportion of patients taking medication in line with guidance, and improved mental-health-related quality of life. The reviewers also noted that allocation in some trials was not free from bias and that many patients did not complete follow-up. A 2020 study in Health Affairs added the real-world caveat: across a large sample of clinics, average treatment response was substantially lower than in the trials, with wide variation between clinics, and the level of implementation support appeared to matter.

## What the model asks of software

Each element of the model translates into a requirement that ordinary clinic software does not meet.

A registry means the system must treat the programme's patients as a population, not as individual charts. The care manager needs a list: every enrolled patient, their last score, their last contact, who is overdue. Most EMRs are built around the visit and can answer "what happened to this patient?" but not "who in this programme has not been seen in four weeks?".

Measurement to target means the system must store a numerical score at every contact and show its trajectory. A score that is typed into a free-text note is not measurement; it cannot be graphed, filtered or flagged. The scale has to be a structured field with a date.

A shared patient means the access model must allow a doctor, a care manager and a psychiatrist to see the same record at the same time, each with a different role. That sits uneasily with the rule that careful clinic systems adopt for every other patient, which is that a doctor sees only their own. Clinic Manager enforces that rule in the database, through row-level security on 166 of its 167 tables; the mental-health programme is the one place where the rule must be extended to a team rather than an individual, and how the policies do that is a question this publication has put to the company.

A consulting psychiatrist who rarely sees the patient needs a screen that is a caseload review, not a consultation: the list, sorted by who is not improving, with the care manager's notes and the current prescription. A psychiatrist landing on a conventional doctor's dashboard would have to open each chart in turn.

## How Clinic Manager approaches it

The product's documents record a redesign plan for the mental-health programme dated 10 July 2026, with a blueprint that describes the model as "backed by 90+ RCTs", the AIMS Center's figure. The system gives psychologists and care managers a landing screen of their own, and psychiatrists another, separate from the doctor's, nurse's, laboratory and imaging views. Prescriptions carry safety checks, and consultations have diagnosis quick picks. The feature inventory of September 2026 lists the programme alongside the clinic's general modules rather than as a separate product.

What the inventory does not record is the detail that decides whether the programme is Collaborative Care or merely a mental-health module with that name: which symptom scale is captured, whether it is a structured field, whether there is a registry view sorted by trajectory, and how the caseload review is presented to the psychiatrist. Those are the questions a clinic adopting the model should ask of any vendor, and this publication has asked them of this one.

There is also a contextual limit. The trials behind the model were run overwhelmingly in the United States and Europe, in systems with a defined primary care gatekeeper. Qatar's private clinics do not all work that way, and we found no published trial of the model in the Gulf or Lebanon. The evidence says the model works where it has been tried; it does not yet say it works here.

## What remains to be seen

Collaborative Care is one of the few things in mental health with 79 randomised trials behind it and a clear operating manual. The Health Affairs finding is the sobering part: the manual is harder to follow in an ordinary clinic than in a trial, and the gap is implementation, not evidence. Software is part of implementation. A system that keeps the registry, stores the score and gives the psychiatrist a caseload will not make a clinic deliver the model, but a system that does none of those things will make it very hard.

Clinic Manager's programme is in code for a demonstration clinic with synthetic patients. Whether its first real care manager finds the registry she needs on the screen is not something a document can show.
