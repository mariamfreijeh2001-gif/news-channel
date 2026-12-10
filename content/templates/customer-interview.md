---
# ============================================================================
# TEMPLATE: interview (customer, founder, operator, clinician)
# Copy to content/articles/<slug>.md, fill the placeholders, DELETE this block.
# kind: interview, category: interviews (or the beat category if the editor
# prefers; the kicker stays "Interview").
#
# 0. PRE-INTERVIEW CHECKLIST (all items done BEFORE recording starts)
#   [ ] Consent form sent and returned (content/templates/letter-of-appreciation-request.md,
#       Part 2) — covers publication, EN and AR editions, newsletter and social excerpts.
#   [ ] Recording consent stated on the recording itself ("Do you agree that
#       this conversation is recorded for an article in Washington Today?").
#   [ ] Right of review agreed in writing: the interviewee sees THEIR QUOTES
#       (not the whole article) before publication and may correct facts and
#       wording of their own words. They may not change our questions, our
#       framing, or third-party facts. Default review window: 3 working days.
#   [ ] Photo rights: who took the portrait, written licence, model release
#       for any other person visible. No stock portraits. No AI portraits.
#   [ ] Naming rules agreed:
#       - Clinics / companies: named only with the owner's written consent.
#         Otherwise "an outpatient clinic with three branches in Doha".
#       - Patients: NEVER named, never identifiable (no age + condition +
#         city combos, no photos, no screenshots with real records).
#       - Employees mentioned by the interviewee: name only with their own consent.
#       - Competitors: named only for facts we can verify ourselves.
#   [ ] Disclosure established: is the interviewee a customer, partner, employee,
#       investor or relative of a group company? Set disclosure accordingly
#       (owned if they are a customer/partner of a group product).
#   [ ] Payment: none. We do not pay interviewees or their companies. Travel
#       costs we cover are disclosed in disclosure_note.
#   [ ] Interpreter / language: agree the language of the interview and who
#       translates. Quotes translated from Arabic carry "(translated from Arabic)".
#
# 1. QUESTION BANKS (pick 8-12; always include the three "hard" questions
#    marked *, or the piece is a brochure)
#
#   A. CLINIC OWNER / PRACTICE MANAGER
#    1. Walk me through yesterday morning at the front desk, minute by minute.
#    2. What did you run the clinic on before, and what did it cost you per month, all in?
#    3. What was the moment you decided to change systems? Who objected?
#    4. How many days did migration take, and what broke? *
#    5. Which number do you look at every evening? Has it moved? By how much, over what period?
#    6. What did your staff hate in the first month?
#    7. Who can see a patient's record in your clinic today, and how do you know?
#    8. What happens when the internet goes down / the power cuts?
#    9. What do you still do on paper or WhatsApp, and why?
#   10. What would make you leave this vendor? *
#   11. What do patients notice? What do they complain about?
#   12. How do you handle Arabic-speaking patients and Arabic receipts?
#   13. What did the vendor promise that has not arrived? *
#   14. If a colleague opened a clinic tomorrow, what would you tell them to buy, and not buy?
#   15. What question should I have asked?
#
#   B. FOUNDER
#    1. What did you build first, and what did you throw away?
#    2. Who was customer number one, how did you find them, and are they still a customer?
#    3. What does the product cost to run per customer per month? *
#    4. Which decision cost you the most time?
#    5. What do you refuse to build, and who has asked for it?
#    6. How do you decide between Lebanon, Qatar and the wider Gulf as markets?
#    7. Where does your data live, and who else can read it?
#    8. What is the headcount, and who is on payroll versus contract?
#    9. What is the runway, in months, and who funds it? *
#   10. Which competitor do you respect, and what do they do better? *
#   11. What have you promised customers that is not yet shipped?
#   12. What does the Arabic version cost you in time per release?
#   13. What regulation worries you most (PDPPL, MoPH licensing, Law 8/2008)?
#   14. What would make you shut this down?
#   15. What did you get wrong about this market?
#
#   C. CFO / OPERATIONS LEAD
#    1. What was total cost of ownership before and after, including people time? *
#    2. How did you measure it, and over what window?
#    3. What is the contract term, the exit clause and the data-export clause?
#    4. Which KPI changed first? Which has not changed?
#    5. How do you reconcile cash, card and insurance payments at day end?
#    6. What did the audit trail change in your controls?
#    7. Where did the budget come from, and what was cut to fund it?
#    8. What did the vendor get wrong on invoicing or pricing? *
#    9. What is the price you pay now versus the list price, and why?
#   10. How many users do you pay for, and how many actually log in?
#   11. What would you do if the vendor doubled the price next year? *
#   12. Which report do you trust, and which do you re-check in Excel?
#   13. What is your data-residency position, and who signed off on it?
#   14. How long would it take to leave?
#   15. What did you decide not to automate, and why?
#
#   D. IT LEAD / TECHNICAL BUYER
#    1. Describe the architecture as you understand it. Where is the server?
#    2. Who holds admin credentials, and how are they rotated?
#    3. How is tenant isolation done: one database per clinic or row-level security? Have you tested it? *
#    4. What is the backup schedule, where are backups kept, and when did you last restore one? *
#    5. What happened in the last incident, and how did you learn of it?
#    6. Which integrations work (lab, imaging, payment, WhatsApp) and which are manual?
#    7. What is the browser/device policy in the clinic?
#    8. How do you off-board a staff member who leaves on a Friday night?
#    9. What logs can you see yourself, without asking the vendor?
#   10. Which part of the vendor's security story could you not verify? *
#   11. How are updates deployed, and have any broken your workflow?
#   12. What data leaves Qatar/Lebanon, and under what agreement?
#   13. What would a migration out look like? Have you got the export?
#   14. What did you ask for that the vendor refused, and were they right?
#   15. What keeps you up at night about this system?
#
# 2. STRUCTURE OF THE PUBLISHED PIECE (1,100-1,600 words)
#   - Lede: the person doing a concrete thing (a screen, a queue, a receipt).
#   - Who they are and why we spoke (2-3 sentences, including how we found them).
#   - 4-6 themed sections (## headings), each a mix of our paraphrase and
#     their direct quotes. Q&A format is allowed for the final section only.
#   - "What did not work" section is mandatory.
#   - Close with what happens next for them, or an open question.
#   - Disclosure paragraph if any group company is involved.
#
# 3. VERIFICATION BEFORE "approved"
#   [ ] Every number the interviewee gave is marked "according to <name>" or
#       verified against a document they shared (invoice, report, screenshot
#       with patient data redacted). Unverified claims about third parties are cut.
#   [ ] Quotes checked against the recording; edits for grammar only;
#       ellipses marked; translated quotes labelled.
#   [ ] Quote-review completed; log date/time and what changed in review_notes.
#   [ ] Names, titles, company name, city spelled per the consent form.
#   [ ] No patient-identifying detail. No screenshots of real records.
#   [ ] Vendor claims (e.g. "X% faster") are attributed, not stated as fact,
#       unless we measured them.
#   [ ] Photo credit and licence recorded in cover.
#   [ ] disclosure correct; disclosure_note names the relationship.
#   [ ] Recording and signed consent stored in the editorial archive
#       (restricted folder), retention: 3 years after publication.
# ============================================================================
slug: <firstname-lastname>-<topic-in-three-words>
locale: en
title: <"A sharp sentence from the interview", or: What <role> learned from <thing>>
subtitle: <Who the person is, where, and the one specific thing this conversation is about.>
kicker: Interview
excerpt: <25-40 words: who, what they run, the surprising or useful thing they said.>
kind: interview
category: interviews
tags: [<tag-1>, <tag-2>]
authors: [<author-slug>]
companies: [<company-slug-if-a-group-product-is-discussed>]
disclosure: <none | owned | partner>
disclosure_note: <e.g. "<Name>'s clinic is a pilot customer of Clinic Manager, which is built by the group that owns Washington Today. The clinic received no payment for this interview and reviewed only its own quotes.">
cover:
  src: /images/articles/<slug>.jpg
  alt: <Name, role, doing or standing where.>
  caption: <Name at <place>, <month year>.>
  credit: <Photographer name>
  license: <Commissioned (licence on file) | Supplied by subject with written permission>
status: draft
published_at: <YYYY-MM-DDT08:00:00+03:00>
is_featured: false
is_editors_pick: false
sources:
  - title: <Document the interviewee shared, or public source for a context fact>
    url: <URL or "supplied to the editor, on file">
    publisher: <Publisher>
key_facts:
  - label: <e.g. Branches>
    value: "<3>"
    source: <according to <name>, interview of <date>>
review_notes: |
  Interview: <date>, <place/online>, <duration>, language <EN/AR>, recorded: yes.
  Consent form: returned <date>. Quote review: sent <date>, returned <date>, changes: <summary>.
  Photo: <who>, licence <on file>. Open facts to verify: <list>.
---
<LEDE: the person doing one concrete thing. Where, when, which screen or queue.>

<WHO AND WHY: two or three sentences; how we came to speak; the relationship
to any group company stated here if disclosure is owned or partner.>

## <Theme 1: the before>

<Paraphrase + quote.>

## <Theme 2: the decision>

<Paraphrase + quote. Include who objected and what it cost.>

## <Theme 3: the day-to-day now>

<Paraphrase + quote. One number, attributed.>

## What did not work

<Mandatory. Their words on what failed, what the vendor has not delivered,
what they still do by hand.>

## <Theme 5: the open question>

<Optional short Q&A, three to five exchanges.>

<CLOSE: what happens next for them, or what remains unknown.>

<DISCLOSURE PARAGRAPH if any group company is discussed; otherwise delete.>
