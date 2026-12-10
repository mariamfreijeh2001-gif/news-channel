# Outstanding requirements and owner inputs

Everything the platform needs from the owner before or shortly after launch, and every fact in the launch content that the research could not verify. Nothing listed here has been guessed in the published material; where the site needs a value it says "to be confirmed" or uses a safe generic wording.

Priority: **A** blocks launch, **B** blocks a specific story or feature, **C** improves quality.

## A. Blocks launch

| # | Item | Where it is used | What we need |
|---|---|---|---|
| A1 | **Legal publishing entity.** ~~To be confirmed.~~ **Resolved 7 December 2026: PETIC Holding.** The footer, ownership and about pages, the launch editorial, the opinion piece, the PETIC Holding profile and the defaults now name it; the address used is the group's West Bay headquarters from its website. | `content/settings.yaml` → `ownerName`, `content/pages/ownership.md`, `introducing-washington-today`, `owned-media-can-be-honest…` | Still open: the commercial registration number, if it is to be shown on the ownership page. |
| A2 | **Named editor and signatories.** All drafts are bylined "Washington Today Editorial Desk". Two opinion pieces and the launch editorial must carry a real person's name. | `content/authors/`, the two `kind: opinion` drafts, `introducing-washington-today` | Editor's name, title, short bio, photo with permission; who signs each opinion piece. |
| A3 | **Ownership chain of the companies in the directory.** Which entities belong to the group that owns the publication. The directory treats PETIC Holding, PETIC International, Clinic Manager, Engaz Energy, Al Khalejia Alduwaliya, LA EDEL and Lusail Corp as affiliated by over-disclosure. (Four unrelated personal projects were removed from the directory on 10 December 2026 at the owner's instruction.) | `content/companies/*.yaml` → `is_affiliated`, `parent` | Confirm each `is_affiliated` flag and parent; correct any that is not part of the group. |
| A4 | **Supabase, Vercel, Resend and domain accounts** and the environment variables in `.env.example`. The sending domain must be verified (SPF, DKIM, DMARC) before the newsletter is enabled. | `docs/DEPLOYMENT.md` | Owner-controlled accounts; we never used or copied credentials from the other repositories. |
| A5 | **Social accounts.** The footer, the launch editorial and the social strategy name LinkedIn, X, Instagram, YouTube and Facebook. None is confirmed to exist. | `content/settings.yaml` → `socialAccounts`, `introducing-washington-today` | Create the accounts (or tell us which to drop) and give the handles. The social-accounts list in Settings is empty until then. |
| A6 | **Choose the branding direction.** Direction A is implemented; B and C are documented in the study. | `docs/study/00-project-study.md` §2 | A decision, or approval of A. |
| A8 | **Which group entity builds Clinic Manager.** The stories say "built by the publisher's group". | Clinic Manager stories and profile | The name of the developing company, if it is to be shown. |
| A7 | **Approve the editorial standards, ownership, corrections, privacy and terms pages** as published policy. They are written as commitments. | `content/pages/*.md` | Sign-off or edits. Qatari counsel should read privacy and terms (PDPPL references). |
| A9 | **Access to the reference website.** The owner asked that the design and the Euro AI coverage follow the reference domain attached earlier. The build environment's network policy refuses that domain, so neither its layout nor its Euro AI article could be read. | Design alignment; Euro AI stories (currently sample copy) | Add the domain and its `www` alias under Allowed domains in the cloud environment's settings (Network access → Limited → Allowed domains), or paste the Euro AI text and screenshots into the conversation. |

## B. Blocks a specific story or feature

| # | Item | Story or feature | What we need |
|---|---|---|---|
| B1 | **Clinic Manager pricing** (QAR 490 / 990 / 1,790 a month; founding offer) is owner-approved for the product website but the profile asks that it be confirmed before editorial use. | `clinic-manager-sets-out-a-five-phase-commercial-roadmap`, `pricing-clinic-software-in-the-gulf…` | Yes/no to quoting, and the current figures. |
| B2 | **Product name "may change"**: Clinic Manager (name, domain, DPA and terms are open roadmap items). | All Clinic Manager stories, company profile | Final names and domains on the day of publication. |
| B3 | *(withdrawn: concerned a company that is not part of the group)* | — | — |
| B4 | **Web Summit participation.** No participation by any group company is recorded anywhere. The Web Summit story deliberately claims none. | `the-road-to-web-summit…`, calendar week of 31 Jan 2027 | Whether the group will attend Web Summit Qatar 2027, which product, booth or not. |
| B5 | **Consent to report internal documents**: the Clinic Manager roadmap, architecture and pricing documents, the PETIC Holding planning and QA documents, and the Lovable-origin rewrites. | The owned-company stories list the exact items in `review_notes` | Written approval per story, or the passages to remove. |
| B6 | **Customer stories and reviews.** The brief asked for customer stories and testimonials. No real customer with consent exists in any repository. At the owner's request (10 December 2026) the reviews and directory now carry clearly labelled **sample** testimonials and a sample company, "Euro AI (sample)", to be replaced before launch; the calendar's customer-story slots remain conditional. | `/reviews`, `/companies/*`, calendar | Names of customers willing to be interviewed and to sign the consent template (`content/templates/letter-of-appreciation-request.md`). We will not publish any testimonial without it. |
| B7 | **Executive names.** "Sheik Salah" is the only executive named on any group site, without title or surname context. | `why-gulf-trading-groups…` | Name, title, spelling, and whether he may be quoted. |
| B8 | **Demo clinic naming.** "Avenir clinic – West bay" is the demo organisation in the Clinic Manager roadmap; the original private clinic is never named. | Clinic Manager stories | Confirm the demo clinic is not a real customer; confirm no clinic may be named. |
| B9 | *(withdrawn: concerned a company that is not part of the group)* | — | — |
| B10 | **Arabic review.** Four articles (`introducing-washington-today`, `twelve-questions-clinic-owners…`, `the-case-for-bilingual-software…`, `qatar-digital-agenda-2030…`) and all eight policy pages have AI-assisted Arabic drafts (`content/articles/*.ar.md`, `content/pages/*.ar.md`), each marked in `review_notes` as needing native review. Transliterations of product names (كلينك مانجر, لا إيدل) are the translator's and should match any official Arabic branding. | `/ar`, CMS → article → "Create translation" for the rest | A native Arabic editor to review these drafts before publication and to translate the remaining stories. |
| B11 | **Newsletter issues 1–3** reference stories by planned date; dates in the drafts and the calendar were reconciled to the calendar, but the editor should re-check once real publication dates are set. | `content/newsletters/` | Confirmation of the launch week schedule (calendar proposes Tue 8 Dec 2026). |

## C. Facts to verify before each story is published

Each draft's `review_notes` lists its own items; the recurring ones are:

- Qatar **Law No. 8 of 2008** (consumer protection): press reports disagree on which articles carry the Arabic-invoice rule; obtain the consolidated Arabic text before quoting article numbers (four stories).
- **PDPPL health-data permit authority**: sources name MCIT, NCGAA or the former MoTC; confirm the current authority with counsel (three stories).
- **Qatar Digital Agenda 2030** programme count (23 vs 32) and the exact names of the six pillars (one story).
- **"98% of private companies in Qatar are SMEs"** and the IMF credit-share figure: confirm the OBG/MOCI page (two stories).
- **Benchmark prices** in the pricing story (Ooredoo CloudClinik, Clinicea, Insta HMS) come from an internal study and are labelled unverified.
- **Engineering figures** (table, trigger, test and migration counts) are dated in each story; re-count at publication.
- **FDA AI-device count**, **WhatsApp user figures**, **McKinsey 2026 survey**, **ONC proxy-access figure**, **Collaborative Care trial counts**, **Startup Qatar ticket sizes**, **QFC licence fee**: each is attributed and dated; refresh at publication.
- **External URLs**: the research budget ran out before several citations could be re-opened; every `sources` entry should be opened once by the editor.
- Several stories ask for **on-the-record quotes** from named roles (lead engineer, clinic owner, QDB/MCIT, a Doha radiologist). The desk should request them in launch week.

## D. Known limitations of the build (not owner inputs)

- No scheduler is configured (Vercel Hobby). Scheduled articles and timed newsletter digests only go out when `/api/cron/publish` and `/api/cron/digest` are called; see `docs/DEPLOYMENT.md` §3 for the daily, external or Pro options.

- The CMS has been verified against the database layer and the build, but not driven in a browser against a live Supabase project (needs A4).
- Social cross-posting (LinkedIn, X, Meta, YouTube APIs) is scaffolded as environment variables only; the launch plan posts manually from the CMS "social posts" suggestions.
- Archiving an article removes it from the public site; the editorial standards ask for a dated notice at the old URL. Until that is built, add a redirect in CMS → Redirects when archiving (recorded in the study §13.5).
- Analytics in the CMS reads the internal page-view table; GA4 (if enabled) is a separate dashboard.
- Search is Postgres full-text in production and a weighted substring match in seed mode; both work, neither is Algolia-grade. Adequate for the launch volume.
