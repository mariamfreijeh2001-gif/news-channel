# Editorial workflow and standards

Status: v1, 2026-12-06. Owner: editor. Applies to washingtontoday.net (EN and AR), The Briefing / الموجز, and the publication's social accounts.
Companion documents: `content/STYLE-GUIDE.md` (voice, sourcing), `content/README.md` (front matter and build rules),
`docs/editorial/90-day-publishing-calendar.md`, `docs/editorial/social-media-distribution-strategy.md`, templates in `content/templates/`.
Reference frameworks adopted: the Trust Project's 8 Trust Indicators (https://thetrustproject.org/) and the Journalism Trust Initiative
self-assessment (https://journalismtrustinitiative.org/about); the public Standards page (`content/pages/standards.md`) summarises this manual.

## 1. Roles

| Role | May | May not |
|---|---|---|
| **Admin** (publisher's technical owner) | Manage users and roles; site settings; categories; company profiles; publish and unpublish; restore versions; export data; run the seed/build | Edit article text without the editor's knowledge; set `disclosure` on any article; assign the lead slot |
| **Editor** (editor-in-chief; one deputy) | Commission; assign; move any article through every status; approve, schedule, publish, archive; set `disclosure`, `is_featured`, `is_editors_pick`; approve covers and quotes; publish corrections; approve AI-assisted work; approve reviews and letters; set the newsletter | Publish their own writing without a second editor's read (the deputy or admin reads it); approve a story about a group company in which they hold a personal role without recording it in `review_notes` |
| **Writer** (staff) | Create and edit drafts; set every front-matter field except `disclosure`, `is_featured`, `is_editors_pick`, `status` beyond `in_review`; upload images with credit and licence; propose corrections | Publish; schedule; edit another writer's draft without being assigned; contact a group company for a quote without telling the editor |
| **Contributor** (approved outside author, including group-company staff writing opinion) | Submit drafts in their own name; edit their own drafts until `in_review`; see their own review notes | See other drafts; set any status; write news about their own company (only labelled opinion, with the relationship in the byline and `disclosure_note`) |
| **Arabic editor** (editor role scoped to `locale: ar`) | Everything the editor may do on Arabic articles; approve translations | Change the English original |
| **Social lead** (writer role + social queue) | Create and schedule posts from published articles; moderate comments by the rules in the social strategy | Post about an article before it is published; alter a headline on a card |

Every account is personal (no shared logins). Role changes are logged by the admin with a date and reason.

## 2. Status workflow and gates

```
draft → in_review → (changes_requested → in_review)* → approved → scheduled → published → archived
```

| Transition | Who | Gate checklist (all boxes, or it goes back) |
|---|---|---|
| draft → **in_review** | Writer | Title, subtitle, kicker, excerpt (25–40 words), kind, category, tags, authors filled. Body within target length. Every figure has a source in `sources` or `key_facts`; owner-company facts match `docs/study/02-company-and-product-inventory.md` (quoted exactly). Jargon defined on first use. `review_notes` lists what the writer could not verify and every quote with its approval status. No AI-generated quotes, people or images. Build passes (`npm run content:build`). |
| in_review → **changes_requested** | Editor | Written reasons in `review_notes` with a date; name the facts, not the taste. Writer has 2 working days for news, 5 for features. |
| in_review → **approved** | Editor (a different person from the writer) | **Facts verified**: editor spot-checks every number and name against the cited source; unverified claims cut or attributed. **Sources linked**: at least one (none required for opinion), primary where possible, URLs resolve. **Disclosure set**: `owned` if any listed company is affiliated; `disclosure_note` names the relationship; disclosure sentence in the first three paragraphs for industry pieces that mention a group company; Company News category for company_news/product_update/customer_story about group products. **Images licensed and credited**: `cover.credit` and `cover.license` set; company screenshots say "demonstration data" in the caption; no real patient data; no AI image of a person; model releases for identifiable people on file. **SEO fields**: `seo_title` ≤ 60 chars if the title is longer; `seo_description` ≤ 155; slug final and lower-case; cover ≥ 1200 px wide; canonical and hreflang will be set by the build. **Arabic plan**: `review_notes` says "AR: translate by <date>" or "AR: not planned (reason)". **YMYL**: health or legal claims cite primary sources; "Reviewed by" line where clinical claims appear (section 7). **Quotes**: every quote approved by its speaker or cleared as on-the-record at the time (log in `review_notes`). **Headline**: states what happened; no banned words. |
| approved → **scheduled** | Editor | `published_at` set per the calendar (Tue/Wed/Thu 08:00 AST in launch phase); owned pieces not scheduled into a lead slot; newsletter and social entries created; OG image previewed. |
| scheduled → **published** | Editor (or the scheduler, which only publishes `approved` items with a past `published_at`) | Live-page check within 15 minutes: links, cover, disclosure box, structured data, both locales if AR exists; the social queue released. |
| published → **archived** | Editor | Only for pieces that are superseded or legally withdrawn; the URL keeps a notice ("This article was archived on <date> because …"); never a silent 404. Owned-company pieces are archived when the product claim no longer holds, with the dated note. |

An article that misses its gate twice goes back to the Sunday meeting for a decision (rewrite, reassign or drop).

## 3. Owned-company policy

Washington Today is owned by PETIC Holding, whose group companies and products include Clinic Manager and others listed in
`content/companies/*.yaml` with `is_affiliated: true`. For every story that involves any of them:

1. **Disclosure at the top.** `disclosure: owned` renders a box above the body; the body repeats the ownership sentence within the first three paragraphs (industry pieces) or in a closing "Disclosure" section (company pieces). The build refuses an affiliated company without `disclosure: owned`.
2. **Company News section.** Announcements, product updates, milestones and customer stories about group products carry `category: company-news`, which is hidden from the home page, has its own feed, and uses its own kicker colour.
3. **Excluded from Most-read and lead slots.** Owned pieces of any kind are never `is_featured`, never in the home-page lead or second slot, and are filtered out of "Most read". They may be `is_editors_pick` only when the editor records the reason in `review_notes`.
4. **Reported, not approved.** Group companies may be asked for facts and quotes; they do not see the article before publication and cannot veto it. If a company official requests changes, the request and the decision are logged.
5. **No promotional copy.** The style guide's banned words apply doubly. Each owned piece must include what the product does not do, its stage ("no real clinic uses it yet" when true), and at least one external source for context.
6. **Separation of people.** A writer who works for a group company may write only labelled opinion, with the relationship in the byline. The editor does not take instructions on coverage from group management; disagreements are recorded in the monthly standards note.
7. **Proportion.** At most 40 % of originals in any month involve a group company; the monthly review publishes the share.
8. **Competitors.** We cover competitors of group products by the same rules; a competitor story is read by the deputy editor before publication to check for unfair comparison.

## 4. Corrections policy

- **Typos, grammar, formatting:** fixed silently. `updated_at` changes; no note.
- **Facts (names, numbers, dates, attributions, images, headlines that change meaning):** corrected in the text, with a dated note at the end of the article: "Correction, 12 January 2027: an earlier version said …; the correct figure is …". The note also lists in the site's corrections log (`/corrections`), and the correction is posted as a reply under every social post that carried the error within 24 hours. Newsletter errors are corrected in the next edition's first lines.
- **Material errors** (the story's premise was wrong): the editor decides between a corrected article with a top note and a retraction; a retraction keeps the URL with an explanation.
- **Updates** (new information, not an error): "Update, <date>:" paragraph at the top or bottom; `updated_at` set; no entry in the corrections log.
- **Who:** anyone may request a correction at corrections@ (published on the Standards page); the editor replies within one working day and decides within three. Requests from group companies follow the same route and are logged like any other.

## 5. AI-use policy

Allowed, with a human responsible for the result: research and source discovery; outlines; grammar and clarity passes; headline and excerpt options; first-draft translations for the Arabic editor to rework; transcription of recorded interviews (checked against the audio); summarising long public documents the writer has also read.

Not allowed: AI-generated quotes, interviewees, customers, reviews or letters; AI-generated or AI-altered images of real people or of anything presented as a photograph; publishing any AI output unread; using AI to write a story's facts without a source the writer has opened; feeding unpublished interview recordings, patient data or consent forms into tools that train on inputs or are outside the publication's approved tool list.

Disclosure: when AI materially assisted (a translation draft, a substantial first draft of an explainer, a transcript), the article carries the line "AI tools were used for <what>; the text was reviewed and edited by <name>" in the byline area and `review_notes` says which tool. A grammar pass or headline options do not need disclosure. Typographic cover images generated by the site's template are not "AI images"; illustrations made with image models are labelled "AI-generated illustration" in the caption and never depict real people, real products or real places as if photographed.

## 6. Sourcing rules

- Two independent sources for a fact that is not in a primary document; one primary document suffices (law text, regulator page, company filing, release notes we have seen).
- Group-company facts come only from `docs/study/02-company-and-product-inventory.md` or a dated document named in `review_notes`; figures are quoted exactly; contradictions are stated, not resolved by guesswork.
- Quotes: recorded or in writing; the speaker's name, title and organisation; "translated from Arabic" when applicable; approval status logged. Anonymity only when the editor agrees the reason (fear of retaliation, patient safety) and knows the identity; the article states why.
- Documents a source shares are kept in the restricted archive; the article says "seen by Washington Today".
- Links: to the primary source, not to coverage of it; `rel="nofollow"` is not applied to editorial links; affiliate links are not used.
- Press releases are a source, not a story: anything from a release is attributed ("the company said").
- We do not pay for information, interviews or testimonials; we disclose travel or hospitality in `disclosure_note`.
- Prohibited publications from the repositories: see inventory §8.8 (demo-clinic cast, "live" screenshots, price lists, patient reviews, credentials, unconfirmed specifications).

## 7. Health content (YMYL) guardrails

Google's guidance treats health and financial topics as "Your Money or Your Life" subjects that demand first-hand expertise and trustworthy sourcing
(https://developers.google.com/search/docs/fundamentals/creating-helpful-content). Our rules:

1. No medical advice. We report on software, regulation and operations; we do not tell readers how to treat anything. A sentence that could be read as clinical guidance is cut or attributed to a named clinical source.
2. Clinical or regulatory claims cite primary sources: WHO, MoPH Qatar, Lebanese Ministry of Public Health, peer-reviewed research, the law text. Vendor blogs are not sources for clinical claims.
3. A "Reviewed by <name, qualification>" line appears on any article containing clinical claims (e.g. mental-health programme design, implant contraindications); the reviewer is a licensed clinician who reads the final text and is named with their consent.
4. Patient data never appears: no names, no identifiable combinations, no screenshots of real records. Demonstration data is labelled.
5. Claims about outcomes ("fewer missed appointments") are attributed and time-bounded; percentages need the base and the period.
6. Financial claims about clinics (pricing, revenue) are attributed and dated; we do not publish a group product's pricing without the owner's written permission and a date.
7. Any health article is re-checked at six months for changed regulation; `updated_at` and an update note record the check.

## 8. Reviews, testimonials and letters

The site's `reviews.yaml` is empty until real, verified items exist (inventory §1.10). To add one:

1. **Origin:** the person wrote it themselves and sent it from a verifiable address, or said it in a recorded interview. No solicitation scripts; no incentives. Nothing is generated or "polished" by AI.
2. **Verification:** the editor confirms identity (a call or a message to the organisation's published contact), role, and that the organisation exists and uses the product. Logged in the item's `review_notes` with a date.
3. **Consent:** signed permission form (`content/templates/letter-of-appreciation-request.md`, Part 2) covering naming, image, locales and channels. Patients never; employees of group companies never; relatives of group management never.
4. **Content:** no comparative claims about other vendors; no figures the writer cannot attribute; the person may correct their own words only.
5. **Display:** reviews and letters appear with name, title, organisation, date and a disclosure line if the product is a group product; never on the home page lead; never as "ratings".
6. **Withdrawal:** honoured for future use within five working days; removal from live pages where reasonably possible; log kept.
7. **Reader letters for publication:** same verification of identity; edited for length only; the writer sees the edit; anonymised only with the editor's agreement and a stated reason.

## 9. Submissions, tips and complaints: handling and SLAs

| Channel | First reply | Decision | Who |
|---|---|---|---|
| Story tips and press releases (news@) | 1 working day | 3 working days (covered / not covered / need more) | Editor |
| Contributor pitches (opinion, analysis) | 2 working days | 5 working days; accepted pieces get a deadline and the gates in section 2 | Editor |
| Corrections (corrections@) | 1 working day | 3 working days; published note if upheld | Editor |
| Complaints about fairness or disclosure (standards@) | 1 working day | 10 working days with a written answer; unresolved complaints are listed in the monthly standards note | Editor + publisher representative, who may not be from the company complained about |
| Interview and testimonial permissions | — | Consent form returned before any recording is used | Writer, logged by the editor |
| Takedown or privacy requests (privacy@) | 1 working day | 5 working days; patient-related requests actioned immediately | Admin + editor |
| Comments and DMs on social | 1 working day | Rules in the social strategy, section 6 | Social lead |

All inboxes are shared mailboxes read by at least two people; every item gets a ticket (date, sender, decision, who decided). Out-of-hours: Fridays and Saturdays count as non-working days; Ramadan hours are published on the Contact page.

## 10. Records

Kept in the restricted editorial archive for three years after last use: recordings, transcripts, consent forms, source documents, moderation and corrections logs, role-change log, AI-use notes. Access: editor, deputy, admin. Nothing from the archive is shared with group companies.
