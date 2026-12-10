# Launch article plan (24 drafts)

All English drafts use `authors: [editorial-desk]` and `status: draft` unless noted.
Slugs are final. Categories, tags and company slugs must match `content/categories.yaml`,
`content/companies/*.yaml`. Covers: use the listed image or `cover: null` (a typographic
cover is generated automatically for articles without photography).

Available photography/screenshots (under /images/companies/…):
- clinic-manager/: hero-home.webp, feature-billing.webp, feature-doctors.webp, feature-frontdesk.webp, feature-lab.webp (credit "Clinic Manager")
- petic-holding/: sectors-hero.webp, about-hero.webp, who-we-are.webp, our-structure.webp (credit "PETIC Holding")
- petic-international/: drilling-rig-offshore.jpg, construction-cranes-dusk.jpg, desert-road-truck.jpg, agri-irrigation-1.jpg (credit "PETIC International")
- engaz-energy/: hero.jpg, services.jpg (credit "Engaz for Oil & Gas")

| # | slug | kind | category | companies / disclosure | agent |
|---|------|------|----------|------------------------|-------|
| 1 | how-ai-is-transforming-the-future-of-healthcare | analysis | artificial-intelligence | none | A (featured) |
| 2 | next-generation-patient-portals-beyond-appointment-booking | analysis | healthcare-technology | clinic-manager (owned) | A |
| 3 | why-healthcare-providers-are-moving-to-intelligent-medical-records | analysis | healthcare-technology | none | A |
| 4 | inside-the-development-of-a-modern-healthcare-management-platform | feature | healthcare-technology | clinic-manager (owned) | A |
| 5 | what-qatars-consumer-protection-law-means-for-clinic-software | explainer | middle-east-gcc | clinic-manager (owned) | A |
| 6 | nothing-deleted-silently-why-medical-software-needs-an-audit-trail | explainer | healthcare-technology | clinic-manager (owned) | A |
| 7 | the-collaborative-care-model-and-what-it-asks-of-clinic-software | explainer | healthcare-technology | clinic-manager (owned) | A |
| 8 | whatsapp-is-becoming-clinic-infrastructure-in-the-middle-east | analysis | technology | none | A |
| 9 | how-digital-transformation-is-changing-smes-in-the-middle-east | analysis | digital-transformation | none | B (featured) |
| 10 | what-it-takes-to-build-a-technology-startup-in-qatar | feature | startups | none | B |
| 11 | the-road-to-web-summit-from-product-development-to-global-exposure | feature | startups | none | B |
| 12 | from-low-code-prototype-to-production-software | feature | technology | petic-holding, alkhlejia-aldwaliya, clinic-manager (owned) | B |
| 13 | pricing-clinic-software-in-the-gulf-what-the-benchmarks-say | analysis | business | clinic-manager (owned) | B |
| 14 | qatar-digital-agenda-2030-where-smes-stand | explainer | middle-east-gcc | none | B |
| 15 | a-corporate-website-is-infrastructure | feature | digital-transformation | petic-holding (owned) | B |
| 16 | why-gulf-trading-groups-are-building-in-east-africa | analysis | middle-east-gcc | petic-international (owned) | B |
| 17 | one-database-per-clinic-or-one-for-all-the-multi-tenancy-question | explainer | technology | clinic-manager (owned) | C |
| 18 | row-level-security-explained-for-people-who-run-clinics | explainer | technology | none | C |
| 19 | the-case-for-bilingual-software-in-the-gulf | analysis | innovation | la-edel, clinic-manager (owned) | C |
| 20 | twelve-questions-clinic-owners-should-ask-before-buying-software | explainer | healthcare-technology | none | C |
| 21 | owned-media-can-be-honest-here-is-how-we-intend-to-prove-it | opinion | opinion | none | editor (done separately) |
| 22 | introducing-washington-today | company_news | company-news | none | editor (done separately) |
| 23 | clinic-manager-sets-out-a-five-phase-commercial-roadmap | company_news | company-news | clinic-manager (owned) | C |
| 24 | what-google-means-by-experience-expertise-and-trust-and-how-a-new-publication-builds-for-it | explainer | technology | none | C |

Publication dates: for the demonstration build, `published_at` values were shifted on 10 December 2026 onto working days between 2026-11-18 and 2026-12-10 (order preserved) so the Latest page and relative timestamps read as a live site; the real schedule below still governs launch. Originally the plan spread them between 2026-12-08 and 2027-01-20, roughly
three per week, Tuesdays/Wednesdays/Thursdays at 08:00+03:00; the two editor pieces
go first on 2026-12-08. Agent A uses dates in Dec 8–Jan 6; B in Dec 9–Jan 13; C in Dec 10–Jan 20.
Set `is_featured: true` only on #1 and #9; `is_editors_pick: true` on #10, #18, #20.

## Sample content (must be replaced before launch)

The items below are placeholders written around Euro AI, the group's applied-AI studio,
before the owner's real reference material was available. Every one carries `is_sample: true`,
the tag `sample-content` and a `review_notes` line reading "SAMPLE CONTENT for demonstration
only; replace with verified reporting before launch." The copy reads as newsroom writing on
purpose, so that the site can be judged with content in it; every figure, quotation, product
detail and date in them is illustrative, quotations are attributed to roles rather than people,
and sources point at example.com. Replace each with verified reporting, or delete it, before
`npm run content:build -- --publish` is run for launch. Delete the company profile, its logo and
the testimonials in `reviews.yaml` at the same time, then rebuild.

| slug | kind | locale | published_at | score |
|------|------|--------|--------------|-------|
| sample-euro-ai-opens-doha-office-and-hires-first-arabic-nlp-team | news | en | 2026-12-09 | |
| sample-euro-ai-announces-a-demonstration-assistant-for-clinic-front-desks | company_news | en, ar | 2026-12-10 | |
| sample-how-a-small-ai-team-evaluates-a-model-before-shipping-it | explainer | en | 2026-12-15 | |
| review-euro-ai-front-desk-assistant | review | en, ar | 2026-12-16 | 8.2 |
| sample-what-an-applied-ai-studio-in-the-gulf-would-charge-and-why | analysis | en | 2026-12-17 | |
| review-euro-ai-invoice-reader | review | en | 2026-12-21 | 7.4 |
| sample-interview-a-fictional-euro-ai-engineer-on-building-for-arabic-first | interview | en | 2026-12-22 | |
| sample-euro-ai-publishes-evaluation-results-for-arabic-medical-terms | news | en | 2026-12-23 | |
| review-euro-ai-evaluation-toolkit | review | en | 2026-12-24 | 8.8 |
| sample-euro-ais-demonstration-roadmap-for-2027 | product_update | en | 2026-12-29 | |

Also sample: `content/companies/euro-ai.yaml` (profile and `updates`), `public/images/companies/euro-ai/logo.svg`
(placeholder artwork) and the three testimonials in `content/reviews.yaml` (role-only authors,
each body ends with "[Sample testimonial.]").
