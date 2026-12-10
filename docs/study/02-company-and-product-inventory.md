# 02 — Company and product inventory (verified from the cloned repositories)

**Date:** 2026-12-06. **Method:** every fact below was read from the repositories cloned under `/home/user/` (no network). Each fact cites the file it came from. Where repositories disagree, the disagreement is recorded in §8 rather than resolved by guesswork. Nothing in this document should be published until the owner has worked through the checklist in §7.

**Repositories studied:** `petic-holding`, `petic-global`, `engaz-energy`, `alkhlejia-aldwaliya`, `medicalsoftware`, `la-edal`, `Lusail-`.
**Repositories named but not cloned (may hold more products):** `SAIGON`, `AURORA`, `ROMA`, `AsiaTrade`, `tibeco-brand-story`, `Almahacoffe`, `Yonko`, `sherke-test-creator`, `Mariam`, `lusail-test`. See §7 for what each name probably maps to.

**Security note.** The repositories contain Supabase project references, deployment hosts, a Google Search Console verification file, and some product docs describe where demo/test logins are kept. None of those are reproduced here. Only business contact details already printed on the public marketing sites are included.

---

## 1. Executive summary

1. The group is **PETIC Holding**, "a diversified business group based in Doha, Qatar" operating in seven sectors: energy / oil & gas, manufacturing & industrial, food & FMCG, automotive, technology, healthcare, and gold & jewelry (`petic-holding/README.md`, `petic-holding/src/lib/routes.ts`).
2. Its registered office is Office No. 1503, 15th floor, Al-Nasr Tower (A), Building 24, Street 950, West Bay, Zone 60, P.O. Box 5090, Doha; public contact +974 4414 1888 / corporate@peticholding.com (`petic-holding/src/lib/seo.ts`, `petic-holding/src/pages/Contact.tsx`).
3. The holding site lists **twelve group companies**: Engaz for Oil & Gas, PETIC International, Al Maha Group, GO Cylinders, Bab Al-Mshrq Trading, Alkhlejia Aldwaliya, Al Shaheen Motors, Shield X, STOLAS, NELTA for IT, Lee Pharma and Alnawader Gold & Jewellery (`petic-holding/src/lib/companies.ts`).
4. **PETIC International** (petic-global.com) is the oldest operating entity on record: "Since 2002", oil & gas products and services, civil works, roads and agriculture across the Gulf States and East Africa, with a Tanzanian subsidiary (East Trading & Manufacturing Company LTD) and registrations in Rwanda and Uganda (`petic-global/src/data/site.ts`, `petic-global/src/pages/about.astro`).
5. **Engaz for Oil & Gas** (engazenergy.com) describes itself as established in 1991 — the earliest founding date anywhere in the repos (`engaz-energy/src/lib/seo.ts`).
6. The group's **only software product, as far as the repos show, is Clinic Manager**, built by the publisher's group. Which group entity develops it, and how that relates to PETIC Holding's own listed technology companies (STOLAS, NELTA), is **not stated anywhere** in the repos.
7. One medical-software product exists: **Clinic Manager** (an outpatient clinic EMR for Qatar, priced in QAR, first organisation "Avenir clinic - West bay"); the multi-clinic version is on its roadmap.
8. Two more web projects are client or group marketing sites: **LA EDEL** (luxury fashion e-commerce, Doha, demonstration build) and **Lusail Corp** (lusailcorp.com, a second Qatari diversified group with five companies including TIBECO Group).
9. Scale of the engineering estate on this machine: Clinic Manager has 503 migrations, 167 tables, 295 triggers and 1,425+ unit tests (`medicalsoftware/ARCHITECTURE.md`).
10. No Web Summit, award, press coverage, customer testimonial or named reference customer appears in any repository. Every marketing site is deliberately written without them (e.g. `petic-holding/docs/CODE-PLAN.md` §6 PH-20: "Writing more would mean inventing claims about real businesses").

---

## 2. Entity table

| # | Name | Type | One-line description | Sector | Status | Website | Social | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | PETIC Holding | Holding company | Diversified Qatar-based group across seven sectors | Conglomerate | Production (site live) | https://www.peticholding.com | none on site | `petic-holding/README.md`, `src/lib/companies.ts`, `src/lib/seo.ts` |
| 2 | PETIC International ("Petic Global") | Subsidiary (energy / construction) | Qatari engineering, construction, oil & gas products/services, roads and agriculture group, Gulf States and Africa, since 2002 | Energy, oil & gas; construction | Production (GitHub Pages site) | https://petic-global.com | none (icons removed 2026-11-09) | `petic-global/src/data/site.ts`, `src/pages/about.astro` |
| 3 | Engaz for Oil & Gas ("Engaz Energy") | Subsidiary | Integrated energy and industrial services contractor, GCC, "established 1991" | Energy, oil & gas | Production (Vercel site) | https://www.engazenergy.com | none | `engaz-energy/src/lib/seo.ts`, `src/data/services.tsx` |
| 4 | Al Maha Group | Subsidiary (East Africa) | Manufacturing platform: Al Maha Plastic, Al Maha Fridge, Al Maha Gaz Cooker, East Trading & Manufacturing | Manufacturing & industrial | Production (external site) | https://almahagroup.rw/ | none | `petic-holding/src/lib/companies.ts` |
| 5 | GO Cylinders Limited | Subsidiary | LPG gas cylinders, air compressors, energy equipment (Uganda per petic-global) | Manufacturing | Unclear (website identical to Al Maha's — flagged in CODE-PLAN) | (points to almahagroup.rw) | none | `petic-holding/src/lib/companies.ts`, `docs/CODE-PLAN.md` §4 |
| 6 | Bab Al-Mshrq Trading (BAM) | Subsidiary | FMCG import and distribution to Qatari hypermarkets and retail | Food & FMCG | Production (external site) | https://bam.qa/ | none | `petic-holding/src/lib/companies.ts`, `src/data/sector-content.ts` |
| 7 | Al Khalejia Alduwaliya (AKD; "Alkhlejia Aldwaliya"; legal: Gulf International for Trade, Investment & Commercial Representation) | Subsidiary | Coffee, wheat, rice, grains and food-commodity trading from Doha | Food & FMCG / commodities | Production (akd.qa live, Lovable hosting per 2026-07 audit) | https://www.akd.qa | none (only a Google Maps link in `sameAs`) | `alkhlejia-aldwaliya/src/lib/company.ts`, `src/content/en.ts` |
| 8 | Al Shaheen Four Wheel Motors | Subsidiary | New-vehicle and spare-parts sales, Qatar | Automotive | Unclear (no website) | — | — | `petic-holding/src/lib/companies.ts` |
| 9 | Shield X Protection & Tinting | Subsidiary | Paint protection film, ceramic coating, window tinting, Qatar | Automotive | Unclear (no website) | — | https://www.instagram.com/shieldx_qatar/ | `petic-holding/src/lib/companies.ts` |
| 10 | STOLAS Software Development & AI | Subsidiary | "Advanced software solutions and AI-driven systems" | Technology | Unclear (no website; no repo) | — | — | `petic-holding/src/lib/companies.ts` |
| 11 | NELTA for IT | Subsidiary | IT consulting, web and software development | Technology | Unclear (no website; no repo) | — | — | `petic-holding/src/lib/companies.ts` |
| 12 | Lee Pharma | Subsidiary | Medical equipment and healthcare supplies distribution | Healthcare | Unclear (no website) | — | — | `petic-holding/src/lib/companies.ts` |
| 13 | Alnawader Gold & Jewellery | Subsidiary | Gold, diamond jewelry and luxury watches retail, Qatar | Gold & jewelry | Unclear (no website) | — | — | `petic-holding/src/lib/companies.ts` |
| 14 | Sano / Florsa / GoCylinders | Product brands | Appliance, electronics and gas-cylinder brands of Al Maha / GO Cylinders (32 catalogued products) | Manufacturing | Production (certificates on file) | — | — | `petic-holding/src/data/sector-content.ts`, `src/assets/certificates/manufacturing/` |
| 15 | Clinic Manager (repo `medicalsoftware`) | Software product + marketing site | Outpatient clinic EMR for Qatar (QAR, Asia/Qatar, Arabic receipts); multi-tenant on the roadmap | Health-tech | Demo organisation live ("Avenir clinic - West bay"); commercial phases B–E planned | not decided ("Product name, domain" open) | none (placeholder footer) | `medicalsoftware/README.md`, `index.html`, `docs/ROADMAP_COMMERCIAL.md` |
| 16 | LA EDEL (لا إيدل) | Client e-commerce project | Bilingual luxury fashion storefront and admin for Doha | Fashion retail (client) | Demonstration build; indexing off; test checkout | not set (admin.laedel.qa mentioned as example) | none set | `la-edal/README.md`, `src/config/site.ts` |
| 17 | Lusail Corp | Group marketing site (client or related group) | "A diversified corporate group based in the State of Qatar": 7 service areas, 24 services | Conglomerate (trading, food, logistics, energy supply, IT, investment, consumer) | Pre-launch (TODO.md blocking items) | https://www.lusailcorp.com | placeholders ('#') | `Lusail-/data/site.js`, `README.md`, `TODO.md` |
| 18 | TIBECO Group | Company inside Lusail Corp | "Multi-sector business and investment platform in West Bay, Doha"; ISO 9001/14001/45001; ICC Qatar member | Commerce, investment, services | Production (own site) | https://www.tibecogroup.com/ | — | `Lusail-/data/site.js` COMPANIES |
| 19 | Lusail Commercial, ROMA Commercial, Cavallo Laundry, Nero Café | Companies inside Lusail Corp | Trading & logistics; food import & distribution; laundry; café | Various | Unclear | — | — | `Lusail-/data/site.js` COMPANIES |

Third-party names that appear as **clients, brands distributed, partners or certificate issuers** (not group entities) are listed in the profiles below; none should be described as a customer of the group without the owner's confirmation.

---

## 3. Detailed profiles

### 3.1 PETIC Holding (peticholding.com)

**What it is.** The holding site presents PETIC Holding as "a diversified group of companies operating across multiple sectors, including energy, construction, trading, technology, healthcare, automotive services, and luxury retail", operating "through a structured model that combines sector expertise with specialized companies" (`petic-holding/src/pages/About.tsx`). Vision: "To build a diversified and sustainable business group that delivers value across multiple industries". Mission: "To operate and grow a portfolio of companies that deliver reliable solutions". Growth: "developing new business opportunities, strengthening existing operations, and exploring strategic partnerships across regional and international markets" (same file).

**Sectors and companies.** Seven canonical sectors (`src/lib/routes.ts`) and twelve companies (`src/lib/companies.ts`), each with a tagline, description, SEO copy, logo and three headline stats. The stats as published: Engaz "30+ years experience, 10+ service lines, 6m avg client saving"; PETIC International "20+ countries, 100+ projects, 1k+ workforce"; Al Maha "15+ years, 40+ product lines, 300+ workforce"; GO Cylinders "8+ years, 100k+ deliveries, 24/7 service"; BAM "10+ years, 50+ partners, 100+ products"; Alkhlejia "15+ years, 30+ brands, 20+ markets"; Al Shaheen "10+ years, 5k+ vehicles sold, 20+ service bays"; Shield X "5+ years, 2k+ vehicles protected, 10+ service centers"; STOLAS "20+ years, 150+ projects delivered, 500+ skilled workforce"; NELTA "10+ years, 150+ projects, 50+ experts"; Lee Pharma "12+ years, 500+ products, 200+ clients"; Alnawader "10+ years, 800+ designs, 3+ boutiques". The home-page counters animate to 10 (years), 20 (global locations) and 1000 (clients), plus a subsidiaries count (`src/components/GlobalAchievement.tsx`). **None of these figures is sourced in the repo**; treat them as marketing claims pending confirmation.

**Group-level contact and address.** `src/lib/seo.ts` carries an `Organization` schema with telephone +97444141888, email corporate@peticholding.com and the West Bay address above; the footer prints "Office 1503, Al-Nasr Tower (A), West Bay, P.O. Box 5090, Doha – Qatar" (`src/components/Footer.tsx`).

**Food & FMCG evidence.** The sector page lists 16 retail clients by logo (LuLu Hypermarket, Carrefour, Monoprix, Masskar, Grand Mart, Ansar Gallery, Al Saudia, Family Food Centre, Paris Hypermarket, Day to Day, Rawabi, Retail Mart, Safari Mall, SPAR, The Approved Market, Village Markets) and 26 distributed brands (Cadbury, Kit Kat, Ferrero Rocher, Lindt, Kinder, Galaxy, Bounty, Celebrations, Haribo, Chewits, M&M's, Mars, Maltesers, Magnum, Nutella, Nescafé, Oreo, Quality Street, Skittles, Snickers, Twix, Toblerone, Viennetta, Werther's Original, Warrior Crunch and the group's own "Bab Al-Mshrq Fudge") (`src/data/sector-content.ts`). These are retailer and brand logos used on the site; whether they may be named as customers in editorial is a question for the owner (§7).

**Manufacturing evidence.** Fourteen registration certificates are reproduced as images: Africa Solar Co Limited, Al Maha Plastic Company Ltd, Al Maha for Industry Co Ltd, Al Maha Fridge Company Ltd, Al Maha Gaz Cooker Company Ltd, Al Maha Solar Energy Company Ltd, Qatar Metals Company Limited, and Rwanda Standards Board (RSB) certificates for Florsa gas cookers, refrigerators and freezers (`src/data/sector-content.ts`, `src/assets/certificates/manufacturing/`). A 32-item product catalogue of Sano and Florsa appliances (compressors, refrigerators, cookers, irons, TVs, laptops, power banks, washing machines, solar water heaters, display fridges, chest freezers) is in the same file with product photographs under `src/assets/products/manufacturing/`.

**Energy evidence.** Eight reference letters and appointments are shown on the About and sector pages: Yantrika Instruments (distributor appointment), Yemen-Korea General Construction (recommendation), Saudi Pipe Systems (appointment), Total E&P Yemen (reference letter), Abdel Hadi Al-Qahtani & Sons (sales representative), Shengtai Group (partnership certificate), Aleco SRL (appointment), Amecspie-Hawk (Yemen LNG pipeline project) (`src/pages/About.tsx`, `src/assets/certificates/`).

**Tech stack and engineering.** Vite 5 + React 18 + TypeScript + Tailwind + shadcn/ui, React Router 6, Vercel static SPA; no backend; content authored in TypeScript (`README.md`). The site was separated from the Lovable builder (149 lockfile entries repointed, 44 of 49 shadcn components and 54 images removed; JS 351 → 241 kB) and hardened after an external QA report dated 8 September 2026 (27 pre-rendered meta files, a routing guard that simulates Vercel's serving order, gold contrast fixed to 4.63:1, images cut from 13.6 MB to 5.4 MB, security headers, deliberately no analytics) (`docs/CODE-PLAN.md` §0, §6, §7). Thirteen Playwright e2e tests pass against a production build (same file §7).

**Timeline facts.** External QA report 2026-09-08; last commit 2026-11-09 (git). Git history is squashed to one commit, so no earlier dates survive.

**Assets.** Logos `src/assets/petic-logo.svg`, `petic-logo-color.svg`; hero video `public/hero-earth-optimized.{mp4,webm}` with `public/hero-poster.jpg`; `public/og-image.jpg`; 15 subsidiary logos under `src/assets/logos/`; sector photos under `src/assets/sectors/`; `src/assets/earth-vector.svg`.

### 3.2 PETIC International (petic-global.com)

**What it is.** "A Qatari group established across the Middle East and Africa, providing high-quality construction projects and engineering services in the oil and gas sector" (`petic-global/src/pages/about.astro`). Tagline: "Building integrated businesses across key sectors: oil & gas, construction, roads and agriculture in the Gulf States and Africa"; company quote: "Chase the vision, not the money. The money will end up following you."; `since: 2002` (`src/data/site.ts`).

**Contact.** Same Al-Nasr Tower office as the holding (Office 1503, Building 24, P.O. Box 5090), phone +974 4418 8100, info@petic-global.com, sales@petic-global.com; a Tanzanian address, Kisutu Street 2423, Dar es Salaam; a downloadable company profile PDF (`public/Petic-International-Business-Profile.pdf`, compressed from 32 MB to 8.5 MB) (`src/data/site.ts`, `README.md`).

**Journey (as the site tells it).** Phase one: Gulf States & Tanzania — infrastructure and road projects with a fleet of mobile equipment. Phase two: Rwanda & Uganda — household and pharmaceutical products in Rwanda, gas cylinders in Uganda. Today: oil & gas from Qatar — spare parts and specialised equipment for oil wells. Next: "Representing Chinese car manufacturers by creating an assembly workshop in Africa" (`src/pages/about.astro`). The About page names "Sheik Salah" as the person who "has been involved in global business, establishing various companies across the Middle East and Africa" — the only executive named on any group site.

**Operations map.** Saudi Arabia (Al Khobar & Jubail hubs), Oman, Yemen (oilfield supply and maintenance with workshops and warehousing), Tanzania (Dar es Salaam, East Trading & Manufacturing Company: roads, civil works, construction), Algeria (North Africa) (`src/pages/index.astro`).

**Activities.** Five: Oil & Gas Services (asset integrity, material supply, onshore/offshore maintenance, EPC, pre-commissioning, shutdowns, rig moves; chip "API · CSWIP · NACE certified teams"), Oil & Gas Products (forged fittings and flanges, pipeline products, pressure and flow instrumentation, chemicals; chip "ASME · MSS"), Civil Works & Construction ("77+ projects completed for private and public sectors"), Roads Construction ("10+ years"), Agriculture ("Thousands of acres transformed into productive farmland") (`src/pages/*.astro`). A 17-line heavy-equipment list and six general services are in `src/data/site.ts`.

**Partners and registrations.** Partner logos: Almaha for Industry, LINE-X, Petro Sharq Group, TeamOne Shipping & Clearing, Nature for Petroleum, Gas and Minerals (`src/data/site.ts`). Registration images: Certificate of Incorporation (Tanzania), Rwanda Development Board registrations, Uganda Manufacturers Association membership (`src/pages/about.astro`, `src/assets/img/license-*.jpg`).

**Tech stack.** Astro + TypeScript static site, GitHub Pages, custom domain via CNAME; contact form is `mailto:` based (`README.md`). Last commit 2026-11-09 "Remove social media icons and links".

**Assets.** `public/img/logo.svg`, `icon.png`, `og-image.jpg`; 50 photographs in `src/assets/img/` (offshore rigs, refineries, roads, agriculture, fleet) and 27 product renders in `src/assets/img/products/`; `world-map.png`.

### 3.3 Engaz for Oil & Gas / Engaz Energy (engazenergy.com)

**What it is.** "Engaz for Oil & Gas is an integrated energy and industrial services company executing complex projects across the oil & gas, infrastructure, and industrial sectors through a unified, execution-driven delivery model" (`engaz-energy/src/lib/i18n.tsx`). Organisation schema: name "Engaz for Oil & Gas", alternate "Engaz Energy", **foundingDate 1991**, email info@engazenergy.com, telephone +974 4434 1888, Al-Nasr Tower (A), West Bay, P.O. Box 7099, Doha; area served Qatar and GCC; languages English and Arabic (`src/lib/seo.ts`). The Arabic tagline reads "تأسست عام 1991 · قطر والخليج" ("Established 1991 · Qatar and the Gulf").

**Services (seven).** Oil & Gas Services; Engineering & Construction; Logistics & Supply Chain; Equipment & Asset Solutions; Industrial Supply & Procurement; Workforce Accommodation & Site Infrastructure; Trade Facilitation & Customs Support (`src/data/services.tsx`). Five "why us" pillars: Multi-Sector Experience, Integrated Delivery, Rapid Mobilization, Remote Operations, Client-Focused. A six-step timeline on the About page (Company Founded → Integrated Model → Regional Reach → Service Lines "more than ten" → Trusted Partners → Execution-Driven Today) carries no years except the founding (`src/routes/about.tsx`). A Subcontractors page invites partners for "oil & gas, construction, infrastructure, and industrial projects across Qatar and the GCC" (`src/routes/subcontractors.tsx`). A 15-item product gallery (`src/assets/products/product-01..15`) is shown under "Quality products sourced and supplied".

**Tech stack.** TanStack Start (React + Vite), Bun, Tailwind v4, bilingual EN/AR with RTL, Vercel; an enquiry API route; a sitemap route. Last commit 2026-11-09 ("Add P.O. Box 7099").

**Assets.** `src/assets/logo.svg`, `hero.jpg`, `about-hero.jpg`, `about-team.jpg`, `services-hero.jpg`, `subcontractors-*.jpg`, `public/favicon.png`.

### 3.4 Al Khalejia Alduwaliya / Alkhlejia Aldwaliya (akd.qa)

**What it is.** "A Qatari trade & investment house specializing in coffee, wheat, rice, food commodities and agricultural products, with premium green coffee beans sourced from Vietnam, Indonesia, Uganda, Brazil, Ethiopia and Turkey" (`alkhlejia-aldwaliya/src/content/en.ts`). Legal name "Gulf International for Trade, Investment & Commercial Representation" (Arabic: الخليجية الدولية للتجارة والاستثمار والتمثيل التجاري); short name AKD; six accepted transliterations; phone +974 4434 1888; info@akd.qa; office "1st Floor, Office No. 08, Salwa Road, Zone 55, Doha, P.O. Box 7099"; hours Sun–Thu 8 AM–5 PM (`src/lib/company.ts`). Note the office is on Salwa Road, not West Bay, while the P.O. Box and phone are the same as Engaz's (§8).

**Offer.** Three services: Coffee Trading (Robusta and Arabica; custom roasting and packaging for roasters and cafés), Wheat & Food Industries ("our specialised factories in Turkey produce flour, semolina, pasta and specialty mixes"), Grains & Pulses Trading (rice, barley, lentils, chickpeas). Compliance copy cites Codex Alimentarius and FGIS inspection. Vision: "the first choice for trade and investment partners in Qatar and the wider Gulf" (`src/content/en.ts`). Full Arabic mirror in `src/content/ar.ts`.

**Engineering story.** A dated audit (2026-07-28) found the site still served from the Lovable builder's Cloudflare hosting with an inert `vercel.json`, 35 unapplied SEO redirects, soft-404s and "a brand name that collides with two established Qatari companies" (`docs/MIGRATION-AND-SEO-PLAN.md`). The current code is a clean TanStack Start app with a single `COMPANY` constant feeding JSON-LD, social meta and the contact page. Last commit 2026-11-09 ("Update company P.O. Box to 7099").

**Assets.** `src/assets/logo.png`, `hero-coffee.webp`, `hero-wheat.webp`, `coffee.webp`, `wheat.webp`, `grains.webp`, `doha.webp`, `doha-about.webp`, six origin flags; `public/icon-512.png`.

### 3.5 Clinic Manager (repo `medicalsoftware`)

**What it is.** "An outpatient clinic EMR for one private clinic in Qatar" (`medicalsoftware/CLAUDE.md`), presented publicly as "Clinic Manager — the operating system for modern clinics… appointments, patient records, queues, clinical care, diagnostics and billing into one system" (`index.html`). Multi-tenant and "hospital-grade" are on the roadmap (`README.md`). It began as Lovable low-code output and "has been progressively rewritten; no lovable string remains in src/" (`CLAUDE.md`).

**Qatar specifics.** Timezone Asia/Qatar, currency QAR, phone +974, Friday weekend; invoices and receipts in Arabic as Consumer Protection Law 8/2008 requires (`src/lib/printI18n.ts`); staff UI English-only by decision (`CLAUDE.md`, `ARCHITECTURE.md`). The public site's "Built for Qatar" section lists: Qatari riyals and clinic time, Arabic on every receipt, insurance split (co-pay vs insurer), every change audited, access enforced by the database, doctors see only their own patients (`src/website/sections/BuiltForQatar.tsx`).

**Modules (from `docs/CURRENT_FEATURES.md`, 2026-09-20, and later docs).** Patient registry with national-ID and duplicate detection, CSV import, merge; diary with month/week/day/list, hard availability gates, out-of-hours override; walk-ins and queue; nurse station and triage; consultations with diagnosis quick picks, prescriptions with safety checks, lab and imaging worklists with critical results; a mental-health programme built on the Collaborative Care Model (`docs/MENTAL_HEALTH_PROGRAM_BLUEPRINT.md`); billing with numbered receipts, co-pay, claims tracking, cash till with second-person review; HR (leave, attendance, payroll, commissions); patient portal (off for launch); FHIR and C-CDA export edge functions. Role landings: admin/receptionist → Home board; doctor; psychologist and care manager; psychiatrist; nurse; lab; imaging (`docs/CURRENT_FEATURES.md`).

**Scale.** "~510 TS/TSX files, ~105k LOC, 66 routes, 167 tables, 288 migrations; RLS on 166 of 167 tables, 295 triggers, 182 functions; 1,425 unit tests, Playwright e2e, 44 live-database verification suites" (`ARCHITECTURE.md`, written 2026-08-30); by 2026-10-22: "929 .ts/.tsx in src, 486 migrations, 69 verify scripts, 197 vitest files, 18 Playwright specs" (`CLAUDE.md`); on disk today 503 migration files and 211 test files. Gates on 2026-10-14: "unit 2,668; full Playwright 104 passed" (`docs/HANDOFF_2026-10-13.md`). Public "proof" strip: "Six hundred price rows. Forty staff, eleven departed. Four years of history" (`src/website/sections/Proof.tsx`).

**Commercial plan.** Phases A (stabilise the one clinic) → B (pilot-ready, 4–8 weeks) → C (multi-clinic infrastructure, 6–10 weeks) → D (website and organisation integration, "the product under its own name") → E (commercial operations). The existing project "is the first commercial organisation, 'Avenir clinic - West bay': the demo environment… Its data must remain synthetic"; every real clinic, including "the original Avenir clinic", is provisioned fresh (`docs/ROADMAP_COMMERCIAL.md`, 2026-10-12). A separate control plane (organisations, plans, subscriptions, demo requests, "no patient data, ever") and an Owner Console app exist in `control-plane/` and `apps/owner-console/`.

**Pricing (owner-approved 2026-10-14, QAR, VAT excluded, `src/website/lib/pricing.ts`).** Starter QAR 490/month (4,900/year; founding 2,450/year; 2 doctors, 6 staff); Clinic QAR 990/month (9,900/year; founding 4,950; 5 doctors, 15 staff, 100 GB); Group QAR 1,790/month (17,900/year; founding 8,950; 10 doctors, 40 staff, 250 GB); extra doctor QAR 150/140/120; founding price 50% off yearly, locked 36 months, first 15 clinics; one-time setup "up to QAR 500, confirmed after your demo". The research behind it benchmarks Ooredoo CloudClinik (QR 899/month at 2017 launch), Clinicea (USD 59–89 per practitioner), Insta HMS (USD 40/user) (`docs/commercial/PRICING_RECOMMENDATION_2026-10-14.md`). Qatar regulatory findings: Arabic invoices mandatory (Law 8/2008), MoPH health-insurance data "hosted inside the state of Qatar", PDPPL (Law 13/2016) permit for health data, ICD-10-AM/ACHI coding, E-Jaza sick leave (`docs/MARKET_RESEARCH_QATAR_2026-10-11.md`).

**Timeline.** Mental-health plan 2026-07-10; architecture doc 2026-08-30; feature inventory 2026-09-15; launch report 2026-09-29; new-front-end plan 2026-09-21; market research 2026-10-11; pricing approved 2026-10-14; demo clinic reset 2026-10-19 and 2026-11-16 (14 fictional patients); last commit 2026-11-16. Handbooks and PDFs exist: `docs/CLINIC_HANDBOOK_2026-09-15.pdf`, `docs/Clinic_Manager_Product_Guide.docx`, `docs/Clinic_Manager_Product_and_Mobile_Report.pdf`.

**Assets.** `public/og-image.jpg`, `favicon.svg`, `public/clinics/avenir-clinic-west-bay.svg` (a clinic logo); website images `src/website/assets/` (hero-home.webp, feature-billing/doctors/frontdesk/lab.webp, logomark.svg, diff-1..3.webp); screenshot sets under `docs/screenshots/` (consult, doctor, front desk, phone, readiness — some file names say "live", see §8).

### 3.6 LA EDEL (repo `la-edal`)

**What it is.** "A bilingual (English / العربية) luxury fashion storefront and administration dashboard for LA EDEL, built as a digital extension of the brand's Packaging System: deep Edel Green, Bordeaux accents, fine gold details" (`la-edal/README.md`). "Status: demonstration build… 12 sample dresses at a placeholder price (QAR 100)… AI-generated sample photography. Checkout is a test checkout… Search-engine indexing is off." Next.js 15, React 19, Tailwind v4, three.js packaging reveal, Zustand, Supabase or a demo provider; admin with orders, products, inventory, customers, discounts, content, reports, team and audit log (built 2 December 2026, `docs/PHASE2_STATUS.md`, `docs/ADMIN_PLATFORM_REPORT.md`). Doha market study (November 2026) and competitor research (30 November 2026) in `docs/`. The client's own material (packaging PDF, 13 dress photos SS082…SS480) sits in `laedel-media/`. Last commit 2026-12-06 — the newest repository on the machine. No legal entity, contact, Instagram/TikTok or payment provider is set ("Remaining business configuration", `README.md`). The exact nature of LA EDEL's relationship to the group (client vs. group brand) is not stated.

### 3.7 Lusail Corp (repo `Lusail-`, lusailcorp.com)

**What it is.** "A diversified corporate group based in the State of Qatar"; tagline "Building Businesses. Creating Value."; "One Group. Multiple Businesses. Shared Ambition."; contact info@lusailcorp.com, +974 4434 1999, location "State of Qatar" (`Lusail-/data/site.js` SITE). Five companies: TIBECO Group (own site tibecogroup.com; ISO 9001/14001/45001; ICC Qatar member), Lusail Commercial (commodity trading and freight: sulphur, coffee, sugar, edible oils, wheat), ROMA Commercial (fresh produce, rice and essential foods to supermarkets, hotels, caterers), Cavallo Laundry, Nero Café (COMPANIES). Seven service areas and twenty-four services, a Supplier Portal with sourcing events, sourcing reach across six regions (Qatar, UAE, Türkiye, Lebanon; Ukraine, Bulgaria, Spain; China, India, Indonesia, Vietnam, Singapore, Turkmenistan, Kazakhstan; Ethiopia, Uganda, Libya; Canada, US, Brazil, Colombia; Australia). Static site generated by a custom Node renderer with a Resend-backed contact function. `TODO.md` marks specifications, origins and supplier events as "indicative — confirm before launch *blocking*" and notes four AI-generated product photographs (sulphur, sugar, edible oils, industrial materials, made 5 November 2026). Last commit 2026-11-17. **Relationship to PETIC Holding is not stated**; the commodity lines (coffee, wheat) overlap with AKD's, and the uncloned repos `ROMA`, `tibeco-brand-story` and `lusail-test` almost certainly belong to this group.

---

## 4. People

Only names printed in public-facing site content are listed; commit authors and internal documents are excluded. Fictional names in demo data (e.g. the Clinic Manager demo cast, "Felix" in a hero mock) are deliberately omitted.

| Name | Title / role as printed | Entity | Where | Classification |
|---|---|---|---|---|
| Sheik Salah | "has been involved in global business, establishing various companies across the Middle East and Africa" (no title given) | PETIC International | `petic-global/src/pages/about.astro` | public site content |
| "The clinic owner is a physician" (unnamed) | Owner of the Qatar clinic | Clinic Manager | `medicalsoftware/CLAUDE.md` | internal doc only |

No executive of PETIC Holding, Engaz, AKD, Lusail Corp or TIBECO is named anywhere.

---

## 5. Story angles

### PETIC Holding
1. **"Twelve companies, seven sectors, one tower."** A portrait of a Doha holding whose portfolio spans LPG cylinders in East Africa and Toblerone on Qatari shelves. Fact: companies and sectors in `petic-holding/src/lib/companies.ts`; certificates in `src/data/sector-content.ts`.
2. **The East Africa manufacturing bet.** Al Maha Plastic, Fridge, Gaz Cooker, Solar and Qatar Metals, with Rwanda Standards Board certificates and a 32-product Sano/Florsa range. Fact: `src/assets/certificates/manufacturing/`, `src/data/sector-content.ts`.
3. **From Lovable prototype to hardened site.** How the group site shed a low-code builder, 44 unused components and 54 images, and why it deliberately runs no analytics. Fact: `docs/CODE-PLAN.md` §0 and §6 (PH-21).
4. **What the holding site refuses to say.** The engineers declined to pad thin pages: "Writing more would mean inventing claims about real businesses" — an angle on editorial honesty. Fact: `docs/CODE-PLAN.md` §6 PH-20.
5. **The FMCG distribution map of Qatar.** Sixteen retailers and 26 brands via Bab Al-Mshrq. Fact: `src/data/sector-content.ts` (needs owner permission to name clients).

### PETIC International
1. **"Since 2002": from Gulf roads to Rwandan factories to Chinese car assembly.** The four-phase journey on the About page. Fact: `petic-global/src/pages/about.astro`, `src/data/site.ts`.
2. **77 projects and a fleet.** The civil-works claim and the 17-item heavy-equipment list. Fact: `src/pages/civil-works-and-construction.astro`, `src/data/site.ts`.
3. **Tanzania, Rwanda, Uganda on paper.** The registration certificates as a story of licensing across East Africa. Fact: `src/assets/img/license-*.jpg`.
4. **"Chase the vision, not the money."** The company quote as a profile hook. Fact: `src/data/site.ts`.

### Engaz for Oil & Gas
1. **Established 1991, rebranded Engaz Energy.** The oldest date in the group and the dual-name strategy (legal vs brand). Fact: `engaz-energy/src/lib/seo.ts`.
2. **Seven service lines in two languages.** A fully bilingual EN/AR site with RTL. Fact: `src/lib/i18n.tsx`.
3. **The subcontractor call.** A standing invitation to partners across Qatar and the GCC. Fact: `src/routes/subcontractors.tsx`.

### Al Khalejia Alduwaliya
1. **Six coffee origins to Doha.** Vietnam, Indonesia, Uganda, Brazil, Ethiopia, Turkey. Fact: `alkhlejia-aldwaliya/src/content/en.ts`.
2. **Turkish wheat, Qatari tables.** "Our specialised factories in Turkey produce flour, semolina, pasta." Fact: same file.
3. **A name that Google could not find.** The SEO audit on a brand "that collides with two established Qatari companies" and six transliterations. Fact: `docs/MIGRATION-AND-SEO-PLAN.md`, `src/lib/company.ts`.
4. **Leaving Lovable's Cloudflare for Vercel.** Fact: `docs/MIGRATION-AND-SEO-PLAN.md` §0.

### Clinic Manager
1. **Arabic on every receipt — because the law says so.** Law 8/2008 and the fines behind a product decision. Fact: `medicalsoftware/docs/MARKET_RESEARCH_QATAR_2026-10-11.md`.
2. **The clock bug that kept coming back.** "A large share of this codebase's historical bugs are one bug: something computed a date on the browser's clock." Fact: `CLAUDE.md` §1.
3. **Pricing a clinic EMR in riyals.** Three tiers, founding price locked 36 months for 15 clinics. Fact: `src/website/lib/pricing.ts`.
4. **Mental health inside a general clinic.** The Collaborative Care Model blueprint "backed by 90+ RCTs". Fact: `docs/MENTAL_HEALTH_PROGRAM_BLUEPRINT.md`.
5. **Where should Qatar's health data live?** Supabase has no Qatar region; MoPH residency guidance. Fact: `docs/MARKET_RESEARCH_QATAR_2026-10-11.md` finding 2.
6. **"Never run db push."** A cautionary tale about 286 migrations and live patient data. Fact: `README.md`.

### LA EDEL, Lusail Corp
1. **Dressing for the occasion in Doha.** The market study's thesis that occasion, not colour, drives search. Fact: `la-edal/docs/DOHA_MARKET_AND_DESIGN_STUDY.md`.
2. **A packaging system turned into a website.** Edel Green, Bordeaux, gold; the 3D box reveal. Fact: `la-edal/docs/BRAND_GUIDELINES.md`.
3. **A group site that hides its companies.** Lusail Corp names its five companies in one strip only and routes enquiries by desk. Fact: `Lusail-/README.md`.
4. **"No intermediaries, no fees."** The supplier code of conduct and the anti-fraud stance. Fact: `Lusail-/data/site.js` GOVERNANCE.

---

## 6. Reusable assets

### Logos and marks
- PETIC Holding: `petic-holding/src/assets/petic-logo.svg`, `petic-logo-color.svg`, `public/favicon.svg`, `public/og-image.jpg`.
- Subsidiary logos (webp): `petic-holding/src/assets/logos/{engaz,petic-international,almaha,gocylinders,gocynders,bab-almshrq,alkhlejia,alshaheen,shieldx,stolas,nelta,leepharma,n-jewelry,sano,florsa}.webp`.
- PETIC International: `petic-global/public/img/logo.svg`, `icon.png`, `og-image.jpg`; partner logos `src/assets/img/partner-*.jpg`.
- Engaz: `engaz-energy/src/assets/logo.svg`, `public/favicon.png`.
- AKD: `alkhlejia-aldwaliya/src/assets/logo.png`, `public/icon-512.png`.
- Clinic Manager: `medicalsoftware/src/website/assets/logomark.svg`, `public/og-image.jpg`, `public/clinics/avenir-clinic-west-bay.svg`.
- LA EDEL: `la-edal/public/assets/brand/{wordmark,wordmark-gold,wordmark-green,monogram,monogram-gold,monogram-green,lockup}.svg`, `og-default.jpg`.
- Lusail Corp: `Lusail-/site-assets/logo/lusail-corp-{horizontal,mark,wordmark}-{full-color,reversed,navy,black,white,gold}.svg`.

### Brand colours and fonts
| Brand | Colours | Fonts | Source |
|---|---|---|---|
| PETIC Holding | gold hsl(38 45% 58%), gold-strong #906f37, dark/secondary via CSS vars | Inter | `petic-holding/src/index.css`, `docs/CODE-PLAN.md` PH-06 |
| PETIC International | navy #002e42, gold #fad55b, ink #0f1c24, sand #faf7ee | Outfit, Inter | `petic-global/src/styles/global.css`, `src/layouts/Base.astro` |
| Engaz Energy | primary oklch(0.2 0.04 250) navy, accent oklch(0.74 0.14 75) gold, background oklch(0.95 0.005 90) | Archivo, Instrument Serif, Work Sans | `engaz-energy/src/styles.css`, `src/routes/__root.tsx` |
| AKD | cream/sand/brown/gold/sage oklch tokens (gold oklch(0.68 0.13 75)) | Cormorant Garamond, Inter | `alkhlejia-aldwaliya/src/styles.css`, `src/routes/__root.tsx` |
| Clinic Manager | ink #333333 / #111111, body #6e6e6e, line #e8e8e8, panel #f7f7f7, tint #f3f7fb, blue button #0070d6, outline #57a1f8 | (Figma-derived; see website.css) | `medicalsoftware/src/website/website.css` |
| LA EDEL | Edel Green #1F3F34, Bordeaux #6B2131, Gold #C2A062, gold-ink #7F6230, ivory #F7F3EC | Castoro Titling, Castoro, Jost, Amiri, Noto Kufi Arabic | `la-edal/src/styles/tokens.css`, `docs/BRAND_GUIDELINES.md` |
| Lusail Corp | ink #0B1A3A, gold #D3A750, gold-text #7d5a1d, paper #f8f7f6 | Inter, Newsreader | `Lusail-/assets/css/site.css`, `site-assets/font/` |

### Photography, screenshots and video
- Hero video: `petic-holding/public/hero-earth-optimized.mp4/.webm` (+ `hero-poster.jpg`).
- Industrial photography: `petic-global/src/assets/img/*.jpg` (50 images), `engaz-energy/src/assets/*.jpg`, `petic-holding/src/assets/{about-hero,sectors-hero,gas-cylinders,who-we-are,our-structure}.webp`. Note `docs/CODE-PLAN.md` says the energy cylinder photo "suggests it is AI-generated" and two sector images are hot-linked from Unsplash.
- Product renders: `petic-global/src/assets/img/products/` (27), `engaz-energy/src/assets/products/` (15), `petic-holding/src/assets/products/manufacturing/` (32).
- Clinic Manager screenshots: `medicalsoftware/docs/screenshots/*/` and `docs/mobile-report/img/`, `docs/product-guide/img/` — check each for synthetic data before use (§8).
- LA EDEL campaign imagery (AI-generated samples, labelled as such): `la-edal/public/assets/campaigns/`, `products/`, `packaging/`.
- Lusail Corp photography: `Lusail-/site-assets/img/` (four AI-generated product shots noted in `TODO.md`).
- Company profile PDF: `petic-global/public/Petic-International-Business-Profile.pdf`.

---

## 7. Missing information requiring owner input

1. **Group structure.** Confirm which entities PETIC Holding actually owns (all twelve listed companies?), and the legal relationship to Lusail Corp / TIBECO and LA EDEL. None is stated in the repos.
2. **Legal entity names and registration numbers** for PETIC Holding, PETIC International, Engaz, LA EDEL, Lusail Corp.
3. **Official product names.** The Qatar EMR is "Clinic Manager" on its site but "Product name, domain, pricing, DPA and terms" are open in `medicalsoftware/docs/ROADMAP_COMMERCIAL.md`.
4. **Founding dates.** Engaz: 1991 (its site) vs "30+ years" (holding site, consistent) — confirm. PETIC International: 2002. Al Maha, GO Cylinders, BAM, AKD, Al Shaheen, Shield X, STOLAS, NELTA, Lee Pharma, Alnawader: no dates anywhere.
5. **Launch dates and current status** of: Clinic Manager's first paying clinic (is "Avenir clinic - West bay" a real customer?), LA EDEL's shop and Lusail Corp's site.
6. **Customer names allowed to publish.** The 16 retailers and 26 brands on the PETIC food sector page; the eight energy reference letters.
7. **Social accounts.** Only Shield X (Instagram) has a URL. PETIC Holding, PETIC International (icons removed 2026-11-09), Engaz, AKD, Clinic Manager, LA EDEL and Lusail Corp have none or placeholders.
8. **Team.** No executives, founders or spokespeople for any group company except "Sheik Salah" (no title, no surname context). Need names, titles, bios, approval to publish, photos.
9. **Photos.** No executive or team photographs exist in any repo. Several hero images are AI-generated or Unsplash hot-links.
10. **Web Summit participation.** Not mentioned in any repository. Need: edition, dates, booth/stage, which product, who attended, any photos or press.
11. **Awards, press coverage, certifications.** None found beyond the ISO claims on TIBECO (Lusail Corp site) and the registration certificates reproduced on PETIC sites. Confirm ISO status of PETIC companies.
12. **Addresses.** Reconcile AKD (Salwa Road, Zone 55) with the Al-Nasr Tower address used by PETIC Holding, PETIC International and Engaz, and the two P.O. Boxes (5090 vs 7099); the holding's QA note says the map pin is "still worth confirming on the ground".
13. **Headcount and financial figures.** All "years / projects / workforce / clients" stats on the holding site are unsourced; confirm or drop.
14. **STOLAS and NELTA.** Do they have websites, products, staff? Do they develop any of the group's software products?
15. **Uncloned repositories.** Likely mapping to confirm: `ROMA` → ROMA Commercial (Lusail Corp); `tibeco-brand-story` → TIBECO Group; `lusail-test` → Lusail Corp; `Almahacoffe` → an Al Maha coffee brand (not otherwise mentioned); `SAIGON`, `AURORA`, `AsiaTrade`, `Yonko`, `sherke-test-creator`, `Mariam` → unknown.
16. **Legal review status** of the privacy/terms pages on every site (several are explicitly "pending legal review").
17. **Clinic Manager pricing**: which figures, if any, may be published editorially (they are owner-approved for its site).

---

## 8. Caveats and contradictions

1. **Shared phone and P.O. Box.** Engaz and AKD both publish +974 4434 1888 and P.O. Box 7099, while AKD's street address is Salwa Road and Engaz's is Al-Nasr Tower; PETIC Holding uses +974 4414 1888 / Box 5090 and PETIC International +974 4418 8100 / Box 5090. Lusail Corp's number is +974 4434 1999. Verify before printing any of them.
2. **GO Cylinders' website** is identical to Al Maha's (`almahagroup.rw`); flagged as an open decision in `petic-holding/docs/CODE-PLAN.md` §4.
3. **Al Maha in two sectors** (manufacturing and energy) is a deliberate but unconfirmed choice (same file).
4. **Holding stats vs company sites.** Engaz "30+ years" on the holding site is consistent with 1991; PETIC International "20+ countries, 100+ projects" on the holding site vs "77+ projects" and five named countries on its own site.
5. **Sector copy vs company copy.** The holding's Food & FMCG sector text says "from flour and bakery to packaged foods" and the Technology sector promises "managed technology services for enterprise and government clients in Qatar" — neither is backed by a company page.
6. **Do not publish:** anything from `medicalsoftware` screenshots or backups whose file names say "live" (`docs/screenshots/consult-2026-10-25/BEFORE-live-*`) until confirmed synthetic; the demo-clinic cast (fictional, but reads like patients); any Supabase project reference, deployment host, verification file or demo login; Lusail Corp's indicative specifications, origins and supplier events (`TODO.md` says they are not confirmed); LA EDEL's sample prices and AI photography as if real.
7. **Unreleased status.** Clinic Manager: the multi-clinic product is Phase C; the control plane "has not been applied anywhere yet". LA EDEL: demonstration build. Lusail Corp: blocking items open. Reporting any of these as "launched" would be false.
8. **Lovable origins.** PETIC Holding, AKD and Clinic Manager all began as Lovable low-code builds and were rewritten. A story about this is legitimate but should be framed with the owner.
9. **Git history is squashed** to a single commit in every repository, so commit dates only give the last change (2026-11-09 to 2026-12-06); all earlier dates come from the documents themselves.
10. **Marketing stats are unsourced.** Every "N+" figure on peticholding.com and the "projects delivered" counter on petic-global.com has no backing document in the repos.
