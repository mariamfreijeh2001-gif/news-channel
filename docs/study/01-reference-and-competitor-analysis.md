# 01 — Reference & Competitor Analysis

**Project:** New technology & business digital publication, Qatar (planned domain: washingtontoday.net)
**Document type:** Benchmark study / design and editorial research
**Date:** 6 December 2026
**Status:** Draft v1 for internal review

---

## 1. Method and limits

### 1.1 How this study was produced

This study benchmarks seven primary reference publications (TechCrunch, WIRED, The Verge, Forbes, MIT Technology Review, Entrepreneur, Microsoft Source), a set of award-winning editorial sites used as design references, the GCC/Qatar tech-and-business media landscape, corporate-newsroom patterns, and the main trust and disclosure frameworks a new publication should adopt.

Research was carried out in a sandboxed environment with **no direct web access**. The method was therefore:

1. **Web search snippets (verified layer).** Roughly 60 search queries were run against a search index that returns titles, URLs and short extracts. Every claim that comes from this layer is cited inline with a URL and listed in section 9. Where a search returned only secondary or reverse-engineered sources (for example third-party "design system" scrapes of a site's CSS), the claim is marked **unofficial**.
2. **Recalled knowledge (unverified layer).** Where searches were thin, the study falls back on the author's familiarity with these sites as they existed up to mid-2026. Those statements are explicitly tagged **[recalled]**. They should be spot-checked against the live site before being treated as fact in a design brief.
3. **Not done.** No pages were fetched, no screenshots were taken, no CSS was inspected, and no HTML/structured data was read. Statements about exact pixel widths, exact type sizes or the present-day order of navigation items are therefore best read as *patterns* rather than measurements.

### 1.2 What this means for the reader

- Dates of redesigns, launches, ownership changes, prices and named typefaces are **verified** where a URL is attached.
- Descriptions of page anatomy (kicker, dek, byline block, etc.) are a blend of verified coverage and recalled observation; the *pattern* is reliable, the *exact* implementation may have drifted.
- Two factual corrections surfaced during research and are reflected throughout: the MIT Technology Review/Pentagram redesign launched in **June 2018**, not 2019; and the Atlantic redesign referenced in the brief dates to **December 2019**, uses the custom face **Atlantic Condensed** (not "Atlantic Serif", which is an unrelated URW font).
- **washingtontoday.net**: a search for the domain returned nothing indexed for it — only unrelated results for washingtonexaminer.com and washingtondigitalnewspapers.org. As of this study there is no discoverable content, brand or history attached to the domain, which means the publication starts with a blank slate but also with no inherited search equity. A separate note on the domain name itself appears in section 8.

---

## 2. Per-publication profiles

### 2.1 TechCrunch

**Positioning and audience.** The daily paper of record for startups, venture capital and the companies that fund and acquire them. Audience: founders, investors, operators, tech PR. Its differentiator is scoop-driven funding/deal news plus an events business (Disrupt, StrictlyVC) that feeds the editorial brand. Ownership: AOL (2010–2017), Yahoo (2017–2025); Yahoo announced the sale to Regent LP in March 2025, retaining a small stake ([Habr summary](https://habr.com/ru/post/893318), [TechCrunch site map era context](https://techcrunch.com/site-map/)).

**Masthead and identity.** The wordmark is a heavy, geometric, lowercase-feeling "TechCrunch" in a single solid green, simplified to one shade in the 2013 redesign ([TechCrunch, 2013](https://techcrunch.com/2013/10/15/techcrunch-has-redesigned-again)). Green remains the single brand accent; nearly everything else on the page is black, white and grey.

**Typography.** The October 2024 relaunch ("TechCrunch reimagined") announced "far better navigation, a fresh color palette, a more modern aesthetic" ([TechCrunch, 2 Oct 2024](https://techcrunch.com/2024/10/02/techcrunch-reimagined-welcome-to-our-new-design)). The rebuild was done with 10up (engineering, on WordPress with the block editor) and design agencies Turtle Design and Code & Theory ([10up](https://10up.com/blog/2024/techcrunch-relaunches-in-partnership-with-10up/)). None of the sources document a typeface change. **[recalled]** The live site pairs a heavy grotesque sans for headlines and UI with a readable sans for body copy; there is no serif in the system, which keeps the "wire service for startups" tone.

**Colour.** Green accent (#0A8F3C-ish family), black type, white ground, light-grey rules and card backgrounds. The 2024 relaunch leaned harder into high-contrast black blocks and green highlights. **[recalled]**

**Homepage structure.** Post-2024: a top story block (one large lead, two or three secondaries), followed by a "Latest" river. Section modules (Startups, Venture, AI, Apps, Security, etc.) alternate with event promos and newsletter signup bands. Sidebars are used sparingly; the layout is mainly full-width stacked bands with ad slots between them (leaderboard above the river, in-feed units, a sticky right-rail MPU on desktop). **[recalled, consistent with the 10up description of a "ground-up rebuild"]**

**Navigation.** The 2018 design used a distinctive left-hand vertical nav with no top menu ([TechCrunch, 2018](https://techcrunch.com/2018/03/13/welcome-to-the-new-techcrunch/amp)). The 2024 relaunch returned to a conventional top bar with a hamburger "all sections" panel. The site map and footer list Startups, Venture, Events, Startup Battlefield, StrictlyVC, Newsletters, Podcasts, Videos, Partner Content, TechCrunch Brand Studio and Crunchboard (jobs) ([site map](https://techcrunch.com/site-map/); [desktop page capture](https://techcrunch.com/?p=3099334)).

**Article anatomy.** Category kicker → headline → byline with author avatar and timestamp (date and time, time zone) → hero image with credit line → body in a single centred column with a right rail for ads and "Most Popular". Related story cards are inserted inline mid-article. Newsletter CTA at the end of the body. Author bio card is short (name, role, beat). No reader comments on articles. **[recalled]**

**Sponsored and affiliate disclosure.** TechCrunch publishes an "affiliate and monetization standards" page stating that revenue comes from "display advertising, clearly-defined sponsor content from partners, ticket sales to our events, and affiliate links within editorial coverage", and that these mechanisms are "entirely separate from editorial decision-making" ([TechCrunch standards](https://techcrunch.com/techcrunch-affiliate-monetization-standards/)). Sponsored material runs under "Partner Content" / "TechCrunch Brand Studio" labels listed in the nav.

**Newsletters.** Restructured in January 2024 into a daily edition (previously "Daily Crunch", now "TechCrunch Daily News") plus vertical weeklies: Startups Weekly, TechCrunch Space (formerly Max Q), Crypto, Mobility, Fintech, The Exchange ([TechCrunch, Jan 2024](https://techcrunch.com/2024/01/13/techcrunchs-newsletters-are-changing-heres-what-you-need-to-know); [newsletters page](https://techcrunch.com/%20newsletters/)). TechCrunch+ (the paid subscription) was wound down in 2024 **[recalled]**; the current model is ads + events + sponsorship.

**Social, video, podcasts.** Equity (flagship VC podcast) moved to video in September 2025 and is distributed on Spotify, Apple, YouTube, X and Threads ([TechCrunch, Sept 2025](https://techcrunch.com/2025/09/19/techcrunchs-equity-podcast-is-on-video-starting-today)). Found and StrictlyVC Download are additional shows; StrictlyVC and Disrupt stage interviews are repurposed as YouTube content.

**SEO.** URL pattern `/YYYY/MM/DD/slug/` (dated, WordPress-standard). Google News and Top Stories presence is long-standing. Tag pages (`/tag/`) and author pages (`/author/`) are indexable hubs.

**Membership/paywall.** None at present; free with ads.

**Trust signals.** Staff page with beats; about-us page; standards page; dated timestamps; visible corrections appended to articles. The 2011 "editorial independence" dispute after the AOL acquisition is a reminder that owner-publication separation is a live reputational issue in tech media ([TechCrunch, 2011](https://techcrunch.com/2011/09/06/editorial-independence/feed/)).

---

### 2.2 WIRED

**Positioning and audience.** The ideas magazine of technology: long-form, culture, science, security and politics as they intersect with tech, plus a large "Gear" reviews/commerce vertical. Audience: educated general readers, tech workers, policy people. Condé Nast title; founded 1993 with an identity by Plunkett+Kuhr ([techannouncer retrospective](https://techannouncer.com/the-enduring-appeal-of-the-wired-logo-a-design-retrospective/)).

**Masthead and identity.** A bold, wide, all-caps "WIRED" wordmark, used as a flat black (or reversed) block. WIRED UK commissioned a social-friendly compact "W" mark from Sawdust in 2016 ([It's Nice That](https://www.itsnicethat.com/news/sawdust-wired-masthead-design-020316)). The wordmark and cover trade dress are protected trademarks.

**Typography.** The 2015 site redesign (the first since 2007) was built "around bespoke typefaces" taken "straight from the print pages" and integrated with Condé Nast's shared CMS ([HuffPost](https://www.huffpost.com/entry/wired-redesign-magazine-_n_6802790); [FIPP](https://www.fipp.com/news/the-new-card-based-wired-site/)). The print lineage includes Ambroise (introduced in the 2013 redesign) and, for WIRED UK in 2014, a display face by Henrik Kubel/A2Type plus 3D section-opener type by Sawdust ([Creative Bloq](https://creativebloq.com/typography/secrets-sawdust-wired-71412240); [Fonts In Use, 2013](https://www.fontsinuse.com/uses/4902/wired-2013)). **[recalled]** The current site uses a custom high-contrast serif for feature headlines and a compact grotesque for news headlines, UI and body, which gives WIRED its "magazine on screen" feel. Third-party "WIRED design system" pages naming fonts like "WiredDisplay" are not authoritative.

**Colour.** Black and white dominate; a single hot accent (historically red/orange, with vivid colour reserved for feature art) and generous use of full-bleed photography and illustration.

**Homepage structure.** Lead feature ("The Big Story") with large art, followed by a two/three-column grid of section blocks (Security, Politics, Business, Science, Culture, Gear, Ideas) and a "Most Popular" rail. Gear/commerce modules are interleaved. Ads: leaderboard, in-grid units, right rail on article pages. Subscription promotion is persistent (sticky bar, inline cards). **[recalled; section names consistent with the 2025 RSS feed sample showing heavy Gear output — see [HF feed mirror](https://huggingface.co/datasets/broadfield-dev/ticker/blob/main/raw_rss_feeds/https___www_wired_com_feed_rss.xml)]**

**Navigation.** Top bar: section links plus Search, Subscribe, Sign in; hamburger exposes the full taxonomy, newsletters, podcasts, video and magazine archive.

**Article anatomy.** Section kicker → headline (serif for features, sans for news) → dek → byline (author, with link to author page) → date → "Save story" and share icons → hero image with caption and credit → single-column body (~650–700 px) with a right rail → pull quotes in feature stories → inline "Most Popular" and related cards → affiliate disclosure line on Gear stories ("If you buy something using links in our stories, we may earn a commission") → author bio → newsletter module. Comments were removed years ago. **[recalled]**

**Disclosure.** WIRED published an affiliate link policy in 2015 (archived at UNT) explaining that affiliate links are "a common practice in online publishing" and offering an opt-out ([archive](https://webarchive.library.unt.edu/web/20170119191314/https://www.wired.com/2015/11/affiliate-link-policy)). Digiday reports that a centralised Condé commerce team handles partner deals while editors still pick which retailer link accompanies each review ([Digiday](https://digiday.com/media/leaving-money-table-wired-diving-commerce-content)).

**Newsletters and membership.** WIRED launched a metered paywall in February 2018 ("The Next 25 Years of WIRED Start Today", mirrored at [wirednews.pages.dev](https://wirednews.pages.dev/story/announcing-wired-paywall)). In July 2025 it relaunched the subscription at $48/year or $4/month (promo $24 first year) with five weekly **subscriber-only newsletters**, each written by a named journalist ([Press Gazette](https://pressgazette.co.uk/paywalls/wired-launching-forum-style-app-as-added-subscriber-benefit/); [Talking Biz News](https://talkingbiznews.com/media-news/wired-is-launching-five-newsletters-audio-versions-of-articles/)). WIRED reports more than 500,000 paid subscribers, 200,000 of them added in 2025, with US subscription revenue up 24%. WIRED dropped the paywall for FOIA-based reporting in March 2025 ([Talking Biz News](https://talkingbiznews.com/media-news/wired-is-dropping-its-paywall-for-foia-based-reporting/)). WIRED UK's print edition was closed ([Press Gazette](https://pressgazette.co.uk/publishers/magazines/wired-ends-uk-print-magazine-amid-shake-up-of-london-staff-katie-drummond-interview/)).

**Video/podcast.** Uncanny Valley (podcast) **[recalled]**; a large YouTube presence (Tech Support, Autocomplete Interview formats). Audio versions of articles were added for subscribers in 2025.

**SEO.** URL pattern `/story/slug/`; Gear guides target evergreen commercial queries; strong Google News/Discover presence. Tag and author hubs.

**Trust signals.** Author pages; editorial standards and corrections appended to stories; clear separation of Gear (commerce) from reporting; the FOIA-free decision is an explicit public-interest signal.

---

### 2.3 The Verge

**Positioning and audience.** Consumer-technology news, reviews and "how tech intersects with culture and policy", with a strong editorial voice. Audience: gadget enthusiasts, tech industry, media. Vox Media title.

**Masthead and identity.** The September 2022 rebrand introduced "a sharper, simpler logo, more colorful visual design, and new typefaces" ([Wikipedia summary](https://en.wikipedia.com/wiki/TheVerge)). The logo is a chunky, compressed "The Verge" wordmark with a cut-corner "V" device.

**Typography (verified).** The 2022 system uses PolySans (Gradient Type) for headlines — chosen for its visible ink traps — PolySans Mono for labels, Mānuka (Klim) as a condensed display face, and FK Roman (Florian Karsten) as a neutral serif for body copy ([Fonts In Use](https://fontsinuse.com/uses/48536/the-verge-2022-rebranding); [Typeroom](https://www.typeroom.eu/the-verge-redesign-typefaces-twitter-like-feed)). This is one of the few reference sites whose type system is publicly documented.

**Colour.** Deliberately loud: a saturated magenta/pink and acid green, alternating black and white section backgrounds, and a light/dark theme toggle. Nieman Lab ranked "the new typefaces and color palette" second only to the Storystream in importance ([Nieman Lab](https://www.niemanlab.org/2022/09/the-verge-goes-back-to-bloggy-basics-with-a-new-redesign/)).

**Homepage structure.** The 2022 "Storystream" is a reverse-chronological feed that mixes full articles, short "Quick Posts", staff commentary, tweets, external links, YouTube and TikTok embeds, placed next to a column of top stories ([Axios](https://www.axios.com/2022/09/13/verge-goes-after-twitter-new-redesign)). Homepage visits doubled on launch day. In July 2025 The Verge added "follow" features for topics and journalists, producing a personalised feed, and in April 2026 shipped "the next evolution" of the homepage, which separates "what's currently important from what you can read at your leisure" ([Explosion](https://www.explosion.com/180405/the-verge-relaunches-its-homepage-with-a-new-look/); [Talking Biz News, Apr 2026](https://talkingbiznews.com/media-news/the-verge-has-a-new-homepage/)). Vox Media rebuilt its publishing stack for this relaunch ([Vox Product](https://medium.com/vox-media-product-team/if-were-going-to-relaunch-the-verge-we-might-as-well-reinvent-the-whole-media-stack-d523ace2c3b1)).

**Navigation.** Top bar: Tech, Reviews, Science, Entertainment, AI, and more; a "Latest" link to the feed; Subscribe button. **[recalled]**

**Article anatomy.** Kicker/label (e.g. "Review", "Exclusive") → headline in PolySans → dek → byline with author photo and link, plus "author's role" line → date/time → share row → hero image with caption and credit → body in FK Roman at a generous size → pull quotes and "related" cards inline → "Most Popular" rail → comments (The Verge is one of the few tech sites that re-opened comments, now largely subscriber-oriented **[recalled]**) → newsletter CTA. Reviews carry a score and "Agree to continue" disclosures for the terms a product forces on users.

**Disclosure.** The Verge Ethics Statement says affiliate links may generate commissions, that stories containing them carry a disclosure, that affiliate partnerships "do not influence" editorial decisions, and that Vox Media runs a separate commerce team whose pages are marked with a similar disclosure; the site also adheres to Vox Media's Editorial Ethics & Guidelines ([mirror of theverge.com/ethics-statement](https://kompas.wasmer.app/https_www_theverge_com/ethics-statement); [Scribd copy, 2023](https://www.scribd.com/document/658443818/Ethics-Statement-The-Verge)).

**Newsletters and membership.** A sitewide subscription launched 3 December 2024 at $7/month or $50/year with a dynamic metered paywall; the homepage, core news, Quick Posts, Storystreams, live blogs and podcasts stay free, while original reporting, reviews and features are metered; subscribers get an ad-free site and the Command Line (Alex Heath) and Notepad (Tom Warren) newsletters; annual subscribers were promised a limited-edition print magazine ([Semafor](https://www.semafor.com/article/12/03/2024/the-verge-raises-a-partial-paywall-its-a-tragedy-that-garbage-is-free-and-news-is-behind-paywalls); [Subscription Insider](https://www.subscriptioninsider.com/article-type/news/the-verge-adds-a-subscription-and-metered-paywall-fewer-ads-more-value-for-readers); [Nieman Lab](https://niemanlab.org/reading/the-verge-is-launching-a-paywall-tomorrow)).

**Video/podcast.** The Vergecast, Decoder with Nilay Patel (nearly 100 episodes a year, its own YouTube channel and an ad-free feed), part of the Vox Media Podcast Network ([Apple Podcasts](https://podcasts.apple.com/np/podcast/decoder-with-nilay-patel/id1011668648)). Strong YouTube review channel.

**SEO.** URL pattern `/YYYY/M/D/ID/slug` (Chorus-era numeric IDs retained post-migration) **[recalled]**; news sitemap; Top Stories presence; structured data on articles and reviews.

**Trust signals.** Public ethics statement; named authors with pages; dated timestamps including updates; review methodology; openly editorial voice (readers know what they're getting).

---

### 2.4 Forbes

**Positioning and audience.** Business, wealth, leadership and lists (Forbes 400, 30 Under 30, Billionaires). Audience: executives, aspirational professionals, SMB owners, and a long tail of search traffic. Forbes.com uses a **contributor model** in which a wide network of external contributors publish directly to the site ([Wikipedia](https://Www.Wikipedia.org/wiki/Forbes)).

**Masthead and identity.** A classic serif "Forbes" wordmark (Roger Black's typographic history of the title is at [Typeroom](https://www.typeroom.eu/article/forbes-logo)). The 2018 site redesign introduced "new typography, refreshed brand colors, and repeatable UI patterns (e.g., cards)" ([design-system case study](https://and-ji.github.io/case-studies/design-system.html)); Forbes described the homepage as built on "prestigious, prolific and insightful" ([Talking Biz News](https://talkingbiznews.com/?p=90795)).

**Typography.** No current authoritative source was found. **[recalled]** Headlines are set in a high-contrast serif that echoes the masthead; body copy and UI in a neutral sans. Claims that the site uses Work Sans/Inter (Made Good Designs) or Publico (Fontmeme) are unverified.

**Colour.** Dark navy/black and white with a restrained gold/red accent used for "Forbes" badges, list branding and premium products. **[recalled]**

**Homepage structure.** Lead package → "Breaking"/latest list → channel blocks (Business, Innovation, Leadership, Money, Lists, Vetted, Advisor) → heavy ad load including interstitials and "welcome" pages for some entry points → video player → newsletter promos. Forbes is the most ad- and module-dense of the reference set. **[recalled]**

**Navigation.** Mega-menu organised by channel, plus Lists, Video, Newsletters, Forbes Vetted (commerce) and Forbes Advisor (personal finance affiliate). **[recalled]**

**Article anatomy.** Channel kicker → headline (serif) → byline with role label ("Senior Contributor", "Forbes Staff", "Contributor") plus a disclosure line ("I write about…") → date → hero → body with a sticky right rail and in-body ads → "Follow" author CTA → "Most Popular" rail → recommended stories. "Paid Program" / BrandVoice articles carry a label at the top and a "BrandVoice" kicker in the byline position. **[recalled, consistent with sources below]**

**Sponsored/affiliate disclosure.** Forbes states that BrandVoice and contributor-program content "is badged by Forbes" and that paid placements run under its own sponsored/partner badging ([Press Gazette](https://pressgazette.co.uk/news/fake-forbes-websites-and-the-pr-agency-offering-guaranteed-coverage-at-a-price/)). Critics noted that CommunityVoice (Councils) articles were historically not clearly labelled as paid, after which Forbes started marking promoted pieces "Paid Program" ([cblohm.com](https://cblohm.com/?p=27350); [UW–Madison guide](https://guide.businesscommunication.wisc.edu/?p=536)). Forbes Councils are run by a separate licensee, Forbes Councils LLC, whose members pay annual dues and publish in a distinct "Forbes Councils" contributor section with a disclosure ([Climb the Ladder explainer](https://climbtheladder.com/what-is-forbes-business-council-and-is-it-worth-it/)).

**SEO cautionary tale.** In September 2024 Google appears to have taken a manual "site reputation abuse" action against Forbes Advisor, removing roughly 20 million monthly visits; a November 2024 policy tightening hit other publishers' coupon/affiliate subfolders; Forbes cut some freelancers in December 2024; traffic began recovering in March 2025 ([BuzzStream study](https://www.buzzstream.com/blog/forbes-advisor-analysis/); [SE Roundtable](https://www.seroundtable.com/google-hit-forbes-advisor-38147.html); [Press Gazette](https://pressgazette.co.uk/platforms/google-dealt-blow-to-publisher-shopping-revenue-on-eve-of-black-friday-site-reputation-abuse-update/); [SE Roundtable on freelancers](https://www.seroundtable.com/forbes-fires-freelancers-google-site-reputation-abuse-38594.html)). Google's spokesperson clarified that freelance content "in and of itself does not violate" the policy; the violation is content designed to exploit the host site's ranking.

**Newsletters.** Dozens of channel newsletters (Daily Dozen, Forbes Innovation, CIO, Under 30, etc.) **[recalled]**; a pop-over signup is aggressive.

**Membership.** Forbes has experimented with paid tiers and "Forbes Premium"/members-only content; the dominant model remains advertising plus licensing, events and affiliate ([Digiday on BrandVoice revenue](https://digiday.com/publishers/forbes-sees-hope-in-sponsor-content)).

**Video/podcast.** In-house video unit; strong on YouTube and short-form social; "creator-led distribution" is a stated 2025 strategy ([MarketScale](https://www.marketscale.com/industries/engineering-and-construction/forbes-bets-on-creator-led-distribution-as-off-platform-reach-becomes-table-stakes-for-media-brands)).

**Trust signals and weaknesses.** Strong brand, lists and staff reporting; weakened by the contributor/Councils model, the Advisor penalty and fake "Forbes" PR sites exploiting the badge system. For a new publication, Forbes is the case study in how *not* to let monetised third-party content blur the masthead.

---

### 2.5 MIT Technology Review

**Positioning and audience.** The oldest technology magazine (1899), owned by MIT, positioned as explanatory, evidence-led coverage of emerging technology — AI, biotech, climate/energy, computing — for a technically literate professional readership. Signature franchises: 10 Breakthrough Technologies, Innovators Under 35, EmTech events.

**Masthead and identity (verified).** The June 2018 rebrand by Pentagram (Michael Bierut) with in-house CCO Eric Mongeon introduced a monogram in which a 45-degree cut through the "T" forms a lowercase "r", referencing MIT's mid-century graphic heritage (Muriel Cooper, Jacqueline Casey) ([Pentagram](https://www.pentagram.com/work/mit-technology-review); [MIT TR, "Behind the redesign"](https://www.technologyreview.com/2018/06/21/104236/behind-the-mit-technology-review-redesign/); [Design Week](https://www.designweek.co.uk/issues/25-june-1-july-2018/michael-bierut-pentagram-mit-technology-review-tech-magazine-redesign); [press release](https://cdn.technologyreview.com/pressroom/pressrelease/20180626-mit-technology-review-unveils-rebranded-magazine-and-new-mission)).

**Typography and grid (verified).** A new sans-serif typographic system; the angle motif "organizes typography and helps call out information"; layouts use a flexible **12-column grid** ([Typeroom](https://www.typeroom.eu/article/pentagrams-beirut-redesigned-mit-s-heritage-oldest-magazine-world)). **[recalled]** The web body text is a sturdy serif for long reads, headlines a geometric/grotesque sans; the website was built by Upstatement ([Upstatement case study](https://casestudies.upstatement.com/technology-review/)).

**Colour.** White ground, black type, a restrained palette of one accent per section/collection; the 45° angle is used as a graphic device in rules, buttons and image crops.

**Homepage structure.** Navigation seen on a live page lists "The Big Story, Artificial intelligence, Biotech & health, Climate & energy, 10 Breakthrough Technologies, EmTech Future live event, The Kids issue" ([technologyreview.com nav snippet](https://www.technologyreview.com/?hl=ar-EG)). Homepage blocks include a lead "Big Story", a "Feed" with archive counts, topic "Collections", a magazine block and the "MIT Technology Review Explains" series. Ad load is light; subscription promotion is prominent.

**Article anatomy.** Topic kicker → headline → dek → byline + date → hero with credit → body (single column, wide margins, serif) → pull quotes → "Deep Dive" topic links → paywall meter notice ("This is your last free story") → newsletter module → author card. No comments. **[recalled with verified meter wording from [help page](https://www.technologyreview.com/help)]**

**Disclosure (verified).** The native advertising page states that sponsored articles are produced "without editorial staff involvement", that sponsors have no say in editorial decisions, that the publication can reject sponsored pieces, and that sponsored material is not an endorsement by MIT or the editors ([native advertising](https://cdn.technologyreview.com/about/native-advertising)). Custom content is produced by the separate "MIT Technology Review Insights" unit. The editorial guidelines include a corrections policy (minor typos don't need a notice unless they change the facts) ([editorial guidelines](https://www.technologyreview.com/editorial-guidelines)).

**Newsletters (verified).** The Download (weekday, 8 am ET, ~250,000 recipients), The Algorithm (AI, Monday), The Checkup (biotech), The Spark (climate) ([ONA awards entry](https://awards.journalists.org/entries/mit-technology-review-newsletter-portfolio/); [newsletters page](https://www.technologyreview.com/newsletters/)). Stories promoted on social are sometimes unlocked in exchange for a newsletter signup — a notable registration pattern.

**Membership.** Metered paywall; roughly a third of stories are hard-paywalled; free account unlocks newsletters; subscribers get full access and The Algorithm ([Digital Content Next profile](https://digitalcontentnext.org/?p=44929); [help](https://www.technologyreview.com/help)).

**Video/podcast.** EmTech event video; podcasts have come and gone (In Machines We Trust) **[recalled]**; video is not central.

**SEO.** URL pattern `/YYYY/MM/DD/ID/slug/`; AMP variants still exist for older stories; topic hubs ("supertopic") and tag pages; strong Google News presence.

**Trust signals.** MIT ownership, a published mission, editorial guidelines, native-ad policy, named experts, no contributor network. The best of the seven on *separation of church and state*.

---

### 2.6 Entrepreneur

**Positioning and audience.** Practical advice for founders and small-business owners: starting, growing, leadership, money, side hustles, franchising. Audience skews SMB and aspirational; the brand's own media kit claims 16.5M social followers, 7.1M unique visitors and 3.8M magazine readers (self-reported) ([Entrepreneur media kit 2027](https://www.entrepreneur.com/wp-content/uploads/sites/2/2026/11/2027_Entrepreneur_NationalMediaKit_LowRes.pdf)).

**Masthead and identity.** A red, condensed, all-caps "ENTREPRENEUR" wordmark; red is the only accent. **[recalled]**

**Typography.** Not documented in sources. **[recalled]** A conventional pairing: bold sans headlines, serif or sans body depending on era; functional rather than distinctive.

**Homepage structure.** Lead story, then long card grids by topic, video units, "Entrepreneur+" promos and franchise directory modules. Significant ad density. **[recalled]** The 2011 redesign aimed for "a cleaner, more streamlined look" ([Entrepreneur, 2011](https://www.entrepreneur.com/money-finance/entrepreneurcom-redesign-launches-today/220189)); the magazine was redesigned in 2017 while cutting print frequency ([Talking Biz News](https://talkingbiznews.com/?p=83522)).

**Navigation.** Topic taxonomy (Starting a Business, Growing a Business, Leadership, Money & Finance, Science & Technology, Side Hustle, Franchise), plus Entrepreneur+ and Leadership Network. **[recalled]**

**Article anatomy.** Topic kicker → headline → "Key Takeaways" box (a notable, scannable pattern) → byline with "Entrepreneur Leadership Network® Contributor" or "Entrepreneur Staff" label → "Opinions expressed by Entrepreneur contributors are their own" disclaimer → hero → body with in-body ads and related links → author bio. **[recalled]**

**Contributor model (verified).** The Entrepreneur Leadership Network (ELN) is a **paid** membership programme (annual fee, charged on acceptance) that bundles Entrepreneur+ access and publishing rights; contributors "ARE NOT members of the Entrepreneur staff"; editors reserve the right to edit; the guidelines ask for "unique and original ideas — not generic platitudes"; paid members get up to four submissions a month and a dedicated editor ([writer guidelines](https://www.entrepreneur.com/writers-guidelines); [contributor guidelines](https://help.entrepreneur.com/en/knowledge/contributor-guidelines); [membership agreement](https://entrepreneur.com/leadership-network/membership-agreement); [style guide](https://www.entrepreneur.com/leadership-network/style-guide)).

**Newsletters.** Multiple topic newsletters managed via the help centre ([help.entrepreneur.com](https://help.entrepreneur.com/)).

**Membership.** Entrepreneur+ subscription (video courses, premium articles).

**Regional edition.** Entrepreneur Middle East is licensed to BNC Publishing (Dubai) since February 2014, with an Arabic sibling, Entrepreneur Al Arabiya ([Terrapinn partner page](https://www.terrapinn.com/EXHIBITION/SEAMLESS-MIDDLE-EAST/partner-entrepreneur-middle-east.stm); [mena.entrepreneur.com](https://mena.entrepreneur.com/magazine)).

**Trust signals and weaknesses.** Clear contributor labelling and disclaimers are the strength; the pay-to-publish model and the "advice content" format make it the least authoritative of the set for *news*. Useful as a reference for utility formats (Key Takeaways, how-to structure), less so for credibility.

---

### 2.7 Microsoft Source (news.microsoft.com/source)

**Positioning and audience.** Microsoft's owned "news and storytelling platform", launched in early March 2023 under the communications organisation led by Frank X. Shaw ([Campaign](https://www.campaignlive.com/article/microsofts-frank-shaw-reimagining-comms-ai-world/1815084); [PRWeek](https://www.prweek.com/article/1812617/behind-scenes-microsofts-new-news-storytelling-platform-source)). Audience: journalists, customers, partners, employees, policy-makers. The site is explicitly *not* independent journalism; its credibility comes from production quality and clear labelling.

**Site architecture (verified from navigation).** news.microsoft.com is an umbrella with distinct streams: **Source** (features and human-interest storytelling), **Company News** (press releases, earnings), the **Official Microsoft Blog** (executive perspectives), **Microsoft On The Issues** (policy), regional Source editions (Source Asia, Source EMEA/UK) and a "Feature Stories" category ([news.microsoft.com nav](https://news.microsoft.com/en-hk/features/); [Source Asia](https://news.microsoft.com/source/asia/features/three-everyday-ways-microsoft-365-copilot-can-support-journalists-in-the-newsroom/); [UK Stories](https://ukstories.microsoft.com/?p=27691)). This separation — *news about us* vs. *perspective* vs. *policy* vs. *story* — is the pattern to copy.

**Identity and typography.** Microsoft's corporate identity: the four-colour logo lock-up with a grey wordmark; Segoe UI/Segoe Sans for web type **[recalled]**; Aptos was introduced as the Office default in 2023 ([Microsoft Design](https://microsoft.design/news-and-stories/category/craft/)). Source uses large editorial photography, generous white space and light-blue accents.

**Homepage structure.** Hero feature with full-bleed photo → "Latest" grid → themed collections (AI, Sustainability, Accessibility, Gaming) → regional stories → press-kit and media-contact links in the footer. No ads, no paywall. **[recalled]**

**Article anatomy.** Topic label → headline → dek → byline (often a named Microsoft writer, sometimes "Microsoft Source") → date → hero with credit → body with pull quotes, embedded video and image galleries → "Related" → press contact and asset download links. Reading time appears on features. **[recalled]**

**Newsletters/social.** Microsoft Source newsletters by region; distribution relies on LinkedIn, X and YouTube; PRWeek reports the site uses AI in production workflows and Microsoft comms uses AI for measurement ([PR Daily](https://prdaily.com/?p=342248)).

**SEO.** Clean `/source/YYYY/MM/DD/slug/` and `/source/features/slug/` URLs; a 1970-dated test post is still indexable, which is a reminder to clean staging content ([stray post](https://news.microsoft.com/source/1970/01/01/cat-news/)).

**Trust signals.** Named writers, dated posts, separate press-release stream, an "About" statement that it is Microsoft's own publication, and heavy use of third-party voices (customers, researchers). It never pretends to be independent, which is exactly why it reads as credible.

---

## 3. Comparison matrix

| Dimension | TechCrunch | WIRED | The Verge | Forbes | MIT Tech Review | Entrepreneur | Microsoft Source |
|---|---|---|---|---|---|---|---|
| **Core promise** | Startup/VC news of record | Ideas & long-form tech culture | Consumer tech with voice | Business, wealth, lists | Explanatory emerging tech | SMB advice | Corporate storytelling |
| **Last major redesign** | Oct 2024 (10up, Turtle, Code & Theory) | 2015 site; 2025 subscription relaunch | Sept 2022; homepage Apr 2026 | 2018 | June 2018 (Pentagram) | 2011 site / 2017 mag | Launched Mar 2023 |
| **Headline type** | Heavy grotesque sans | Custom serif (features) / sans (news) | PolySans (ink-trap sans) | Serif | Sans system, 12-col grid | Bold sans | Segoe-family sans |
| **Body type** | Sans | Serif/sans mix | FK Roman serif | Sans | Serif | Sans | Sans |
| **Palette** | Green on B/W | Black, white, one hot accent | Magenta, acid green, B/W, dark mode | Navy, gold/red accents | B/W, one accent, 45° motif | Red on white | Microsoft blues, white |
| **Homepage model** | Lead + "Latest" river + bands | Big Story + section grid + Gear | Storystream feed + top stories, personalised | Dense channel modules + ads | Big Story + Feed + Collections | Card grids by topic | Hero + collections |
| **Nav model** | Top bar + hamburger (2024) | Top bar + hamburger | Top bar + Latest | Mega-menu by channel | Slim top bar | Topic mega-menu | Tabs per stream |
| **Kicker/dek/byline** | Kicker, no dek, byline+time | Kicker, dek, byline, author page | Label, dek, byline+role | Kicker, byline+role+disclosure | Kicker, dek, byline | Kicker, Key Takeaways, contributor label | Label, dek, named writer |
| **Reading time shown** | No | No | No | No | No | No | Yes (features) |
| **Comments** | No | No | Yes (subscriber-oriented) | No | No | No | No |
| **Paywall** | None | Metered, $48/yr | Metered, $50/yr | Mostly free + premium | Metered, ~⅓ hard | Entrepreneur+ | None |
| **Flagship newsletters** | Daily News, Startups Weekly, verticals | 5 subscriber-only weeklies | Command Line, Notepad | Daily Dozen + channels | The Download, The Algorithm | Topic lists | Regional Source |
| **Sponsored labelling** | "Partner Content"/Brand Studio | Affiliate line on Gear | Ethics statement + per-story line | "Paid Program"/BrandVoice/Councils | Native-ad policy, Insights unit | "Opinions… their own" | Everything is owned media |
| **Contributor network** | No | No | No | Yes (free + paid Councils) | No | Yes (paid ELN) | Staff + execs |
| **Podcast/video** | Equity (video), Found, StrictlyVC | Uncanny Valley, YouTube | Vergecast, Decoder (YouTube) | Video unit, creators | EmTech video | Video courses | Video features |
| **URL pattern** | /yyyy/mm/dd/slug | /story/slug | /yyyy/m/d/id/slug | /sites/author/yyyy/mm/dd/slug | /yyyy/mm/dd/id/slug | /topic/slug/id | /source/yyyy/mm/dd/slug |
| **Standards page** | Affiliate & monetization standards | Affiliate policy (2015) | Ethics statement | Badging statement (no single page found) | Editorial guidelines + native ad policy | Contributor guidelines | About/press |

---

## 4. Regional landscape: GCC and Qatar

### 4.1 Pan-GCC business and tech media

| Outlet | Owner / base | Language(s) | Notes |
|---|---|---|---|
| **Arabian Business** | ITP Media Group, Dubai | English + Arabic editions | Media kit claims 92% GCC audience, 98% senior/decision-maker, 46% UAE; runs Leadership Summit and audited Achievement Awards ([ITP brand page](https://www.itp.com/brands/arabian-business); [media kit 2026](https://www.itp.com/wp-content/uploads/2026/01/Arabian-Business-Media-Kit-2026.pdf)). |
| **Gulf Business** | Motivate Media Group, Dubai | English | Founded 1996; weekly magazine + site; ~30% C-level readership (2021 kit); annual awards ([Wikipedia](https://en.wikipedia.com/wiki/Gulf_Business); [media kit 2021](https://uploads-ssl.webflow.com/5e52b2208215f01e35f09c03/61c351af14a0f7991e8b4656_Gulf%20Business%20Media%20Kit%202021.pdf)). |
| **AGBI (Arabian Gulf Business Insight)** | London HQ, Dubai newsroom | English | Launched 2022 as a clean, FT-style Gulf business site; Gulf Business reported on 27 Nov 2026 that AGBI is set to close after its parent proposed withdrawing funding in 2027 ([AGBI about](https://www.agbi.com/2022/04/about-us/); [Gulf Business](https://gulfbusiness.com/en/2026/news/agbi-to-close-as-parent-proposes-withdrawing-funding-in-2027/)). A warning that quality alone does not fund a regional newsroom. |
| **Zawya** | LSEG (formerly Thomson Reuters/Refinitiv) | English, with Arabic section **[recalled]** | Wire-style business news and press-release distribution; heavily used by Qatari outlets for syndication ([Zawya Qatar coverage](https://www.zawya.com/en/economy/gcc/qatars-startup-initiatives-fuel-gdp-growth-fnprzcc3)). |
| **Wamda** | Wamda Group / Wamda Capital, Dubai | English and Arabic | Startup news + funding data; reported 2025 as a record year with 647 startups raising $7.5B ([wamda.com](https://www.wamda.com/en/articles); [Enterprise on Wamda](https://enterpriseam.com/category/industries/media/wamda/)). |
| **MAGNiTT** | Dubai | English | VC data platform, not a publication; produced the QDB-sponsored 2025 Qatar Venture Capital Report ([Magnitt](https://www.magnitt.com/research/2025-Qatar-Venture-Capital-Report-51024)). |
| **Forbes Middle East** | Arab Publisher House, Dubai (licensee) | English + Arabic print and digital | Monthly magazine in both languages; lists-driven ([about](https://www.forbesmiddleeast.com/pages/about-us); [CMA partner page](https://cma.gov.ae/partners-detail/arab-publisher-house)). |
| **Entrepreneur Middle East** | BNC Publishing, Dubai (licensee) | English; Arabic via Entrepreneur Al Arabiya | Since Feb 2014 ([mena.entrepreneur.com](https://mena.entrepreneur.com/magazine)). |
| **MIT Technology Review Arabia** | Majarra (formerly Haykal Media), Abu Dhabi, with Dubai Future Foundation | Arabic | Launched Sept 2018 as the eighth language edition; runs Innovators Under 35 MENA; Majarra is a subscription Arabic content network and also launched Fortune Arabia ([Gulf News](https://gulfnews.com/news/uae/education/hamdan-launches-arabic-mit-technology-review-1.2252811); [Arab News on Majarra](https://arabnews.pk/node/1830536/corporate-news); [Innovators Under 35 MENA 2024](https://arabnews.com/node/2584063/{{)). |
| **Inc. Arabia** | 7awi Media Group | English + Arabic | Launched Oct 2023; claims 200K+ audience ([mid-east.info](https://mid-east.info/inc-arabia-partners-with-entarabi-to-empower-arab-startups/)). |
| **TechCrunch** | — | English | No dedicated Middle East edition; coverage of the region is ad hoc (funding rounds, sovereign fund activity). |

### 4.2 Qatar-based outlets

| Outlet | Owner | Language | Relevance |
|---|---|---|---|
| **The Peninsula** | Dar Al Sharq (1996) | English | Daily with an eight-page business section; sister titles Al Sharq (Arabic, 1987) and Lusail (Arabic business daily, Feb 2016) ([Wikipedia](https://en.wikipedia.com/wiki/The_Peninsula_Qatar); [Al Sharq](https://en.wikipedia.com/wiki/Al_Sharq); [Lusail launch](https://thepeninsulaqatar.com/article/15/02/2016/Dar-Al-Sharq-launches-Lusail-daily)). |
| **Gulf Times** | Gulf Publishing & Printing (weekly 1978, daily 1981) | English; sister Al Raya (Arabic) | Strong business desk; frequently carries QDB/startup reporting ([Gulf Times about](https://www.gulf-times.com/about); [startup coverage](https://www.gulf-times.com/article/736509/business/qdb-programmes-enhance-venture-capital-ecosystem)). |
| **Qatar Tribune** | 2006 | English | General daily, pro-government ([Wikipedia](https://Www.wikipedia.org/wiki/Qatar_Tribune)). |
| **Doha News** | Founded 2009 by Shabina Khatri and Omar Chatriwala; blocked in Qatar in 2016; later under new management | English | The only independent digital-native news brand; limited resources; no Arabic edition found ([Doha News](https://dohanews.co/doha-news-is-now-under-new-management/); [Arab News on the block](https://www.arabnews.pk/node/1020931/science-technology)). |
| **ILoveQatar.net** | Community site | English (some Arabic) | Lifestyle/community, not news; valuable for events listings and local SEO ([Feedspot list](https://news.feedspot.com/qatar_news_websites/)). |
| **QNA (Qatar News Agency)** | State | Arabic, English + three more app languages (Oct 2022) | Official source for government and QDB numbers ([QNA](https://qna.org.qa/en/News-Area/News/2026-2/1/qdb-venture-capital-investment-rises-81-in-2025)). |

### 4.3 What the Qatar ecosystem gives a new tech/business title to cover

- Venture investment in Qatar reached a record QAR 214m in 2025 (+81% YoY), with 86% from private and foreign investors; 93% of deals were pre-seed/seed and fintech accounted for 33% ([QNA](https://qna.org.qa/en/News-Area/News/2026-2/1/qdb-venture-capital-investment-rises-81-in-2025); [Gulf Times](https://www.gulf-times.com/article/729499/business/qatar-startup-sector-enters-new-phase-of-growth-says-study/amp)).
- The TASMU Accelerator drew 1,185 applications from 78 countries across two cohorts, with QNB, Deloitte and Ooredoo as cohort champions ([Oxford Business Group](https://oxfordbusinessgroup.com/reports/qatar/2026-report/ict/beyond-incubation-a-maturing-innovation-ecosystem-is-shifting-its-focus-from-creating-start-ups-to-scaling-them-commercially-analysis/)).
- QDB was named "Startup Ecosystem Star 2025" by ICC/Mind the Bridge ([QDB](https://www.qdb.qa/about/news/news/startup-ecosystem-star-2025)).
- Most of this is currently reported as **press-release journalism** (QNA → Gulf Times/Peninsula/Zawya). There is an open lane for explanatory, data-literate, English-first coverage with Arabic summaries — the MIT Technology Review Arabia model for science, the AGBI model for business — provided the economics are solved by owned-media backing rather than ad revenue alone.

### 4.4 Bilingual and RTL handling observed

- **Separate-site model** (Arabian Business, Forbes ME, Entrepreneur ME/Al Arabiya, Wamda): the Arabic edition is a distinct editorial product, usually with its own URL root (`/ar/`), its own homepage and partial translation. Nobody in the set does true paragraph-level parallel text.
- **Arabic-only premium model** (MIT TR Arabia, Majarra): translation plus original Arabic reporting behind a paywall.
- **English-only with Arabic sister title** (Peninsula/Al Sharq, Gulf Times/Al Raya): print-era structure.
- **Technical guidance** (W3C and practitioners): mirror the entire layout with CSS logical properties rather than per-side overrides; pick an Arabic face that matches the Latin face in weight and x-height rather than swapping to a default; increase Arabic type size by roughly 10–15% at the same nominal size; choose images per language rather than mirroring; mirror calendars and handle Arabic-Indic numerals deliberately; proofread with a native Arabic editor ([W3C Arabic gap analysis 2025](https://www.w3.org/TR/2025/DNOTE-alreq-gap-20250402); [W3C bidi tutorial](https://www.w3.org/International/tutorials/bidi-xhtml/Overview.en); [Creative Bloq](https://creativebloq.com/web-design/arabic-91412873); [freeCodeCamp Arabic UX](https://www.freecodecamp.org/news/designing-for-the-arab-user-basic-arabic-ux-for-business-6ff29d4c7c60/); [Greenpeace RTL principles](https://jira.greenpeace.org/secure/attachment/27098/Right-to-Left%20_%20Overall%20design%20principles.pdf)).

---

## 5. Corporate newsroom patterns (owned media that stays credible)

The brief asks how an owner group's publication can cover its own companies without losing credibility. The reference newsrooms converge on six patterns.

1. **Separate streams with different names.** Microsoft keeps Source (stories), Company News (releases), the Official Microsoft Blog (executive opinion) and On The Issues (policy) as distinct, labelled streams under one domain ([news.microsoft.com](https://news.microsoft.com/en-hk/features/)). Shopify keeps a Newsroom ("all company news and press releases") separate from the Engineering blog ([shopify.engineering](https://shopify.engineering/work-with-us)). Siemens runs a press database with reference-numbered releases and separate "Siemens Stories" features ([Siemens press](https://www.siemens.com/global/en/company/press.html); [example release](https://assets.new.siemens.com/siemens/assets/api/uuid:87684e4b-698d-4e36-8839-290e3701916e/HQSIPR202501067074EN.pdf)). Google's The Keyword is the company's public-facing storytelling blog, set in Google Sans (now open-sourced as Google Sans Flex) ([Google Design](https://design.google/library/google-sans-flex-font)). Stripe separates the product blog, the newsroom (stripe.com/press) and Stripe Press (books) and sets everything in Söhne ([Stripe press](https://stripe.com/press); [Fonts in use note](https://fontalternatives.com/inspiration/stripe-sohne/)).
2. **Press-release formality is preserved, not disguised.** Siemens releases open with dateline and reference number, bullet highlights, body, contact block. Readers can tell a release from a feature by shape alone.
3. **Named humans.** Microsoft Source articles carry named writers; releases carry press contacts; executive posts carry the executive's name and photo.
4. **Third-party voices dominate features.** Customer, researcher and partner quotes carry the story; the company is the platform, not the hero. Industry guidance echoes this: "a brand newsroom's primary role is to serve its audience, not the brand itself" ([Stacker](https://stacker.com/blog/former-journalists-how-to-build-a-brand-newsroom?hs_amp=true)); the credibility of a newsroom rests on "third-party acknowledgement" ([pr.co](https://pr.co/blog/how-to-use-an-online-newsroom-to-communicate-directly-with-your-audience)).
5. **Consistency of tone and format.** Vendor research warns that "mixed tone and formats across updates chips away at credibility" ([Cision](https://www.cision.co.uk/resources/articles/online-newsroom-tips-examples/)).
6. **Separate editorial sign-off.** Poynter-derived advice: a separate editor for style and fit plus a separate copy pass, even inside a brand newsroom ([HubSpot CMO guide](https://blog.hubspot.com/opinion/cmo-guide-to-brand-journalism)). Critics of brand journalism "often question the editorial independence of a newsroom created and run by a corporation" ([EBSCO research starter](https://ebsco.com/research-starters/marketing/brand-journalism)); the answer is structure, not assertion.

**Application for the Qatar publication.** Create at launch a visibly distinct stream — suggested label **"From the Group"** or **"Company News"** — with its own kicker colour, its own URL root (`/group/`), its own RSS feed, a standing disclosure box at the top of every item ("X is owned by [Group], which also owns this publication"), and exclusion from the "Most read" and homepage "Top stories" modules. Industry insight pieces that mention group companies must carry an inline disclosure sentence in the first three paragraphs. This mirrors MIT Technology Review's native-ad stance (no editorial staff involvement, no endorsement) and Microsoft's stream separation.

---

## 6. Design principles extracted (with concrete recommendations)

### 6.1 What the award-winning editorial sites have in common

- **The Atlantic (Dec 2019, Peter Mendelsund / Oliver Munday):** a custom condensed serif (Atlantic Condensed by MCKL, later expanded to three widths with italics), a monogram "A", and a stated goal of "elegance and urgency"; it bucked minimalism in favour of typographic richness ([AIGA Eye on Design](https://eyeondesign.aiga.org/the-atlantics-redesign-bucks-minimalist-trends-to-revisit-its-storied-162-year-history/); [MCKL](https://mckltype.com/custom/atlantic); [Design Week](https://www.designweek.co.uk/the-atlantic-magazine-redesigns-in-a-bid-for-elegance-and-urgency/)).
- **Financial Times (2014, Klim):** Financier Display and Financier Text, with Metric as the sans for graphics; the web uses mostly the Display cut on a salmon ground ([Klim](https://klim.co.nz/blog/financier-design-information/); [Fonts In Use](https://fontsinuse.com/uses/16399/financial-times-website-2017); [AIGA](https://eyeondesign.aiga.org/new-financier-font-gives-the-financial-times-a-smart-luxurious-update/)).
- **Bloomberg:** a dense, data-first grotesque system (BWHaas family per unofficial scrapes), thin rules, black/white with a single accent ([Newscast Studio, 2015](https://www.newscaststudio.com/2015/01/29/bloomberg-redesigns-main-website); [unofficial token scrape](https://www.shadcn.io/design/bloomberg)).
- **Semafor (Oct 2022):** "Semafor Yellow", a serif-led system (Feature Flat per unofficial scrape, 13–34 px type scale), and the **Semaform** article structure — The News / The Reporter's View / Room for Disagreement / The View From [elsewhere] / Notable — which separates facts from analysis in the page itself ([Nieman Lab](https://www.niemanlab.org/2022/10/the-media-startup-semafor-launches-with-a-more-honest-article-format-and-lots-of-global-ambition/); [Semafor](https://semafor.com/article/10/18/2022/what-is-a-semaform-anyway-and-why-should-you-care); [CJR](https://www.cjr.org/the_media_today/semafor_launch_review.php)).
- **Rest of World:** a public visual style guide — cobalt #242EF7 primary, greys Pumice #CACACA / Ash #555 / Basalt #262626, dark-mode accent Aqua #9EE9DF, Input Mono for system labels, Moderat for links, rounded-rectangle modules — built with Buck ([style guide](https://restofworld.org/2025/visual-identiy-principles-style-guide/); [launch post](https://restofworld.org/not-a-blog/visual-style-guide/); [Buck](https://www.buck.co/work/rest-of-world)).
- **The Markup:** a public style guide (design.themarkup.org), a nameplate-style logotype by Type Supply with Upstatement, and a headless site ([design.themarkup.org](https://design.themarkup.org/); [Type Supply](https://typesupply.com/portfolio/the-markup); [Upstatement](https://upstatement.com/blog/design-for-non-profit-news-websites-3-tips-for-a-successful-product-launch)).
- **The Information:** broadsheet restraint — Suisse Works, thin black rules, zero border radius, one magenta "Subscribe" button; reads closer to the WSJ than to a SaaS site (unofficial scrape: [shadcn.io](https://www.shadcn.io/design/the-information)).
- **Stratechery:** a single-column WordPress site on Pressable; typography and white space do all the work ([stratechery.com](https://stratechery.com/company/vox/)).
- **Nieman Lab (Oct 2026):** a fresh relaunch worth studying for restrained, text-first design ([Nieman Lab](https://www.niemanlab.org/2026/10/nieman-lab-has-a-new-look/)).
- **SND Best of Digital Design:** recent large-newsroom winners (SCMP's Hong Kong housing story; DIE ZEIT, Weekendavisen and NYT as World's Best-Designed) reward visual storytelling, not template chrome ([SND results](https://snd.org/results/); [44th competition](https://snd.org/best-in-show-winners-announced-for-the-44th-annual-creative-competition/)).

**The shared principles:** one serif + one sans, used with discipline; black type on a white or paper-toned ground with exactly one brand accent; hairline rules and real white space instead of cards and shadows; a strict typographic scale; photographs with captions and credits; a newspaper-style grid that changes rhythm from top to bottom; and a public style guide.

### 6.2 Recommendations for the Qatar publication

**Typography**
- Pair a high-contrast **editorial serif** for feature headlines and body (candidates: Financier-class faces, or open-source Newsreader / Source Serif 4 / Literata) with a **compact grotesque** for news headlines, kickers, UI and data (candidates: Söhne-class, or open-source IBM Plex Sans / Public Sans). Avoid Inter as the display face.
- Arabic companions must be chosen *with* the Latin faces: IBM Plex Sans Arabic pairs with IBM Plex Sans; Noto Naskh Arabic or a Naskh with matching x-height for body serif-equivalent reading; Tajawal/Cairo-class faces for UI. Test both scripts at the same optical size, then set Arabic 10–15% larger ([freeCodeCamp](https://www.freecodecamp.org/news/designing-for-the-arab-user-basic-arabic-ux-for-business-6ff29d4c7c60/)).
- **Type scale (desktop, rem):** 0.75 (meta/kicker), 0.875 (captions, labels), 1.0625–1.125 (body, 17–18 px), 1.25 (dek), 1.5 (card headline), 2.0 (section lead), 2.75 (article headline), 3.5–4 (feature headline). Line height 1.5 for body, 1.1–1.2 for display. Use a modular ratio of ~1.25 and stop at eight steps.
- **Measure:** body column 640–700 px at 17–18 px gives 60–75 characters per line, within the 45–90 range practitioners cite ([UX Planet experiment](https://uxplanet.org/typographical-dilemmas-the-experiment-on-positive-online-reading-experience-78e2f1897109); [Designmodo](https://designmodo.com/text-readability/); [ODPHP guidance on 16–19 px minimum](https://odphp.health.gov/healthliteracyonline/design-easy-scanning/use-readable-font-thats-least-16-pixels)).

**Grid and rhythm**
- 12-column grid (as MIT Technology Review uses), 1200–1280 px max content width, 24 px gutters, 8 px baseline.
- Homepage rhythm, top to bottom: (1) lead package: one 8-col lead + two 4-col secondaries; (2) "Latest" 3-col river with timestamps; (3) a full-width section band per vertical (AI, Health Tech, Business Automation, Startups, Qatar/GCC, World) — each a 4-col lead + 2 stacked 4-col + a list; (4) an analysis/opinion band with author portraits; (5) "From the Group" band, visually distinct; (6) newsletters + podcasts; (7) footer with masthead, standards links, Arabic switch.
- Alternate band backgrounds between white and a warm paper tint (#F7F5F0) rather than cards; use 1 px hairlines in a mid grey for all dividers; no drop shadows.
- Article page: single centred body column; a right rail only below the fold (related, most read, newsletter); no left rail. Sticky share and progress bar are optional; "Reading time" is worth showing (Microsoft Source does; most news sites don't — it is a small, honest utility).

**Colour**
- Ground: white and paper tint. Text: near-black (#111). Rules: #D9D5CE. One accent tied to the brand — a deep maroon (Qatar's flag colour, #8A1538) is the natural candidate — used for kickers, links on hover, the "Live" and "Exclusive" labels and the newsletter button. A second, secondary accent for data visualisation only. Dark mode via palette mapping (Rest of World approach).

**Images**
- Lead/hero: 3:2. Cards: 3:2, with 1:1 for author/opinion. Social: 1.91:1 generated automatically. Always caption + credit; never a stock photo of a handshake or a glowing brain. Commission a small set of illustration styles for AI/health/automation explainers, and build a consistent photo treatment for executive portraits (plain background, consistent crop).

**Navigation and taxonomy**
- Top bar: Latest · AI · Health Tech · Business · Startups · Qatar & GCC · World · Opinion · From the Group · [AR] · Search · Subscribe. A hamburger exposes sub-sections (EMR & Patient Portals, Dental Practice Software, Automation, Digital Transformation), newsletters, podcasts, events, About, Standards.
- URLs: `/{section}/{yyyy}/{mm}/{slug}/` for news (date in path signals timeliness to Google News), `/explainers/{slug}/` for evergreen, `/group/{slug}/` for owned-company news, `/ar/…` mirror for Arabic.

**Article anatomy (recommended template)**
1. Section kicker (grotesque, caps, accent colour) + optional label (Exclusive / Analysis / Explainer / Sponsored / From the Group)
2. Headline (serif for features/analysis, grotesque for news)
3. Dek (one or two sentences, 1.25 rem)
4. Byline block: author photo, name linked to author page, role, "Published" and "Updated" timestamps with time zone (AST), reading time
5. Hero image with caption and credit
6. Body with pull quotes (serif, accent rule), inline related links set as a labelled module, not a card
7. Disclosure box where relevant
8. Author card (bio, beat, contact, social)
9. Newsletter CTA (one, not three)
10. Related / Most read
11. Corrections log (if any) — a visible "Correction" or "Update" note at the foot, dated

---

## 7. Trust and disclosure practices to adopt

### 7.1 Frameworks

- **The Trust Project's 8 Trust Indicators:** Best Practices (standards, funding, mission), Journalist Expertise, Type of Work (news / opinion / analysis / sponsored labels), Citations and References, Methods, Locally Sourced, Diverse Voices, Actionable Feedback. Publishers implement them in page content and in Schema.org markup; Reach plc reported an 8% trust uplift on The Mirror after adopting them ([Trust Project](https://thetrustproject.org/); [SCU feature](https://www.scu.edu/news-and-events/feature-stories/2017/stories/the-trust-project-helps-readers-identify-reliable-news.html); [Poynter](https://poynter.org/?p=497634)).
- **Journalism Trust Initiative (RSF):** CEN Workshop Agreement CWA 17493 (Dec 2019), 130 criteria in two sections (identity & transparency; professionalism & accountability); self-assessment produces a public transparency report, third-party audit produces certification; cited in the EU Media Freedom Act preamble; 2,400+ outlets registered ([RSF explainer](https://rsf.org/en/journalism-trust-initiative-tout-comprendre-%C3%A0-la-certification-des-m%C3%A9dias-d-information); [JTI about](https://journalismtrustinitiative.org/about); [CWA 17493 PDF](https://rsf.org/sites/default/files/cwa17493_0.pdf)). Registering and publishing the self-assessment is free and is a credible early move for a new title.
- **Google E-E-A-T and "people-first" content:** Google asks whether bylines lead to author background, and raters examine author bios for YMYL topics — which explicitly include business and health, two of this publication's core beats ([Google, creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content); [Search Engine Land guide](https://searchengineland.com/guide/google-e-e-a-t-for-seo); [Siteimprove on YMYL](https://www.siteimprove.com/blog/google-e-a-t-and-seo/)). Bylines are "for users, not a ranking bonus", but invented or unverifiable authors are a documented trust failure ([ppc.land](https://ppc.land/e-e-a-t/)).
- **SPJ Code of Ethics (2014):** Seek Truth and Report It; Minimize Harm; Act Independently; Be Accountable and Transparent — including "Distinguish news from advertising and shun hybrids that blur the lines", "Prominently label sponsored content", "Label advocacy and commentary" ([SPJ](https://spj.org/ethicscode.asp)).
- **Google News technical baseline:** Article/NewsArticle structured data is recommended but not required for Top Stories; AMP has not been required since 2021; news sitemaps hold up to 1,000 URLs and only the last two days of articles; content must meet Google News policies and be crawlable ([Google Article docs](https://developers.google.com/search/docs/data-types/article); [news sitemap](https://developers.google.com/search/docs/advanced/sitemaps/news-sitemap?hl=en); [Publisher Center best practices](https://support.google.com/news/publisher-center/answer/9607104?hl=en-GB); [Yoast](https://yoast.com/optimize-news-site/)).

### 7.2 Concrete practices to ship at launch

1. **Standards & Ethics page** (modelled on The Verge's ethics statement and MIT TR's editorial guidelines + native-advertising page): ownership, funding, mission, corrections policy, sourcing rules, AI-use policy, affiliate policy, sponsored-content policy, owned-company policy, contact for complaints.
2. **Masthead page** with every editor and reporter, their beat, photo, bio and contact; **author pages** with archive, beats and disclosures.
3. **Label taxonomy** rendered consistently as kickers: News · Analysis · Opinion · Explainer · Review · Sponsored · Partner Content · From the Group. Each has a defined colour and a hover tooltip that links to the definition.
4. **Owned-company disclosure block**, always at the top, never in a footnote; such stories excluded from "Most read" and homepage top slots; a separate `/group/` RSS.
5. **Sponsored content** produced by a separately named studio, with no editorial staff involvement, a visible label at top and in the kicker, `rel="sponsored"` on outbound links, and an opt-out from the news sitemap.
6. **Corrections**: dated, in-article notes plus a sitewide corrections log; typos fixed silently (MIT TR rule), facts corrected visibly.
7. **Timestamps**: published and updated, with the time zone, on every item; a "Live" label with per-update stamps on live blogs.
8. **Structured data**: NewsArticle with author (Person, with sameAs links), publisher, datePublished/dateModified, image; Organization with ownership details; the Trust Project's schema extensions where feasible; news sitemap; RSS per section.
9. **Health content guardrails**: for EMR/patient-portal/dental-software coverage, add a reviewer line ("Reviewed by …") where clinical claims appear, and cite primary sources — this is YMYL territory.
10. **Register with JTI** and publish the self-assessment; apply to Google News Publisher Center and Apple News at launch; set up Bing/MSN syndication later.

---

## 8. What to avoid: the generic AI-site look and other failure modes

The research on "AI slop" design is informal but consistent ([ux-skill ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list); [DEV: why every AI-built website looks the same](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells); [Impeccable anti-patterns](https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns)). Combined with the failure modes observed in the reference set:

**Visual tells to ban**
- Inter (or any neutral geometric sans) as the headline face; indigo/violet gradients (#6366f1, #8b5cf6, #7c3aed); purple-to-blue hero backgrounds.
- Hero → three equal feature cards → testimonials → CTA → footer. A news site is not a SaaS landing page.
- Rounded cards with drop shadows everywhere; bento grids; glassmorphism; emoji as icons; 3D blobs; "AI" sparkle icons.
- Stock imagery of robots, glowing brains, handshakes, and skyline-at-dusk; AI-generated hero art without disclosure.
- Over-animated hover states, parallax, auto-playing video.
- Identical card sizes down the entire page (no hierarchy = no editing).

**Editorial tells to ban**
- Headlines in the "X: What You Need to Know" / "The Ultimate Guide to…" listicle register; "In today's fast-paced world" openers; unexplained superlatives.
- Content without named humans; "Staff" or "Editorial Team" bylines on anything but wire copy.
- Undated or evergreen-looking news; missing time zones.
- Pay-to-publish contributor networks (the Forbes Councils / Entrepreneur ELN pattern) — the single fastest way to look like a content farm.
- Affiliate or coupon subfolders bolted onto a news domain (the Forbes Advisor lesson).
- Comment sections without moderation capacity; most of the reference set has removed them, and Gannett and MediaNews shut theirs in 2023 ([Poynter](https://www.poynter.org/reporting-editing/2023/gannett-ends-news-website-comments-sections/); [Axios](https://www.axios.com/2023/07/06/online-comments-medianews-group-newspapers-end?stream=top)). Launch without comments; add moderated reader letters or a subscriber forum later.
- Burying the ownership disclosure.

**Brand and domain caution.** The planned domain washingtontoday.net carries no existing footprint, but the name itself signals "Washington, DC news" to both readers and search engines; it will compete semantically with washingtonexaminer.com and similar names (the only results a search for the domain returned). A Qatar-based tech-and-business title using it will need an unusually strong masthead, tagline and About page to pre-empt confusion, and should expect to explain the name in the standards page. If the brand name is still open, a name that encodes the beat or the region would reduce this friction.

---

## 9. Sources

### Reference publications
- TechCrunch redesign announcement (2 Oct 2024): https://techcrunch.com/2024/10/02/techcrunch-reimagined-welcome-to-our-new-design
- 10up, "TechCrunch Relaunches in Partnership with 10up": https://10up.com/blog/2024/techcrunch-relaunches-in-partnership-with-10up/
- TechCrunch 2013 redesign (logo simplified): https://techcrunch.com/2013/10/15/techcrunch-has-redesigned-again
- TechCrunch 2018 redesign (left nav): https://techcrunch.com/2018/03/13/welcome-to-the-new-techcrunch/amp
- TechCrunch affiliate and monetization standards: https://techcrunch.com/techcrunch-affiliate-monetization-standards/
- TechCrunch newsletters change (Jan 2024): https://techcrunch.com/2024/01/13/techcrunchs-newsletters-are-changing-heres-what-you-need-to-know
- TechCrunch newsletters page: https://techcrunch.com/%20newsletters/
- TechCrunch Equity on video (Sept 2025): https://techcrunch.com/2025/09/19/techcrunchs-equity-podcast-is-on-video-starting-today
- TechCrunch site map: https://techcrunch.com/site-map/
- TechCrunch sale to Regent (Habr summary): https://habr.com/ru/post/893318
- TechCrunch 2011 editorial independence post: https://techcrunch.com/2011/09/06/editorial-independence/feed/
- WIRED 2015 redesign (HuffPost): https://www.huffpost.com/entry/wired-redesign-magazine-_n_6802790
- WIRED card-based site (FIPP): https://www.fipp.com/news/the-new-card-based-wired-site/
- WIRED 2013 typography (Fonts In Use): https://www.fontsinuse.com/uses/4902/wired-2013
- Sawdust/WIRED UK typography (Creative Bloq): https://creativebloq.com/typography/secrets-sawdust-wired-71412240
- WIRED UK Sawdust wordmark (It's Nice That): https://www.itsnicethat.com/news/sawdust-wired-masthead-design-020316
- WIRED paywall announcement 2018 (mirror): https://wirednews.pages.dev/story/announcing-wired-paywall
- WIRED 2025 subscription/newsletters (Press Gazette): https://pressgazette.co.uk/paywalls/wired-launching-forum-style-app-as-added-subscriber-benefit/
- WIRED five newsletters (Talking Biz News): https://talkingbiznews.com/media-news/wired-is-launching-five-newsletters-audio-versions-of-articles/
- WIRED drops paywall for FOIA stories: https://talkingbiznews.com/media-news/wired-is-dropping-its-paywall-for-foia-based-reporting/
- WIRED UK print ends (Press Gazette): https://pressgazette.co.uk/publishers/magazines/wired-ends-uk-print-magazine-amid-shake-up-of-london-staff-katie-drummond-interview/
- WIRED affiliate link policy 2015 (UNT archive): https://webarchive.library.unt.edu/web/20170119191314/https://www.wired.com/2015/11/affiliate-link-policy
- WIRED commerce (Digiday): https://digiday.com/media/leaving-money-table-wired-diving-commerce-content
- The Verge 2022 redesign (Nieman Lab): https://www.niemanlab.org/2022/09/the-verge-goes-back-to-bloggy-basics-with-a-new-redesign/
- The Verge 2022 redesign (Axios): https://www.axios.com/2022/09/13/verge-goes-after-twitter-new-redesign
- The Verge typefaces (Fonts In Use): https://fontsinuse.com/uses/48536/the-verge-2022-rebranding
- The Verge typefaces (Typeroom): https://www.typeroom.eu/the-verge-redesign-typefaces-twitter-like-feed
- Vox Media product post on the relaunch: https://medium.com/vox-media-product-team/if-were-going-to-relaunch-the-verge-we-might-as-well-reinvent-the-whole-media-stack-d523ace2c3b1
- The Verge subscription (Semafor): https://www.semafor.com/article/12/03/2024/the-verge-raises-a-partial-paywall-its-a-tragedy-that-garbage-is-free-and-news-is-behind-paywalls
- The Verge subscription (Subscription Insider): https://www.subscriptioninsider.com/article-type/news/the-verge-adds-a-subscription-and-metered-paywall-fewer-ads-more-value-for-readers
- The Verge ethics statement (mirror): https://kompas.wasmer.app/https_www_theverge_com/ethics-statement
- The Verge 2026 homepage (Explosion): https://www.explosion.com/180405/the-verge-relaunches-its-homepage-with-a-new-look/
- The Verge new homepage (Talking Biz News, Apr 2026): https://talkingbiznews.com/media-news/the-verge-has-a-new-homepage/
- Decoder podcast: https://podcasts.apple.com/np/podcast/decoder-with-nilay-patel/id1011668648
- Forbes contributor model (Wikipedia): https://Www.Wikipedia.org/wiki/Forbes
- Forbes typography history (Typeroom/Roger Black): https://www.typeroom.eu/article/forbes-logo
- Forbes 2018 redesign case study: https://and-ji.github.io/case-studies/design-system.html
- Forbes 2018 homepage (Talking Biz News): https://talkingbiznews.com/?p=90795
- Forbes Advisor penalty study (BuzzStream): https://www.buzzstream.com/blog/forbes-advisor-analysis/
- Forbes Advisor penalty (SE Roundtable): https://www.seroundtable.com/google-hit-forbes-advisor-38147.html
- Site reputation abuse update (Press Gazette): https://pressgazette.co.uk/platforms/google-dealt-blow-to-publisher-shopping-revenue-on-eve-of-black-friday-site-reputation-abuse-update/
- Forbes freelancers (SE Roundtable): https://www.seroundtable.com/forbes-fires-freelancers-google-site-reputation-abuse-38594.html
- Forbes badging statement (Press Gazette): https://pressgazette.co.uk/news/fake-forbes-websites-and-the-pr-agency-offering-guaranteed-coverage-at-a-price/
- Forbes Councils explainer: https://climbtheladder.com/what-is-forbes-business-council-and-is-it-worth-it/
- Forbes labelling critique: https://cblohm.com/?p=27350
- Forbes BrandVoice revenue (Digiday): https://digiday.com/publishers/forbes-sees-hope-in-sponsor-content
- MIT Technology Review redesign (Pentagram): https://www.pentagram.com/work/mit-technology-review
- MIT TR "Behind the redesign" (2018): https://www.technologyreview.com/2018/06/21/104236/behind-the-mit-technology-review-redesign/
- MIT TR rebrand press release (June 2018): https://cdn.technologyreview.com/pressroom/pressrelease/20180626-mit-technology-review-unveils-rebranded-magazine-and-new-mission
- MIT TR redesign (Design Week): https://www.designweek.co.uk/issues/25-june-1-july-2018/michael-bierut-pentagram-mit-technology-review-tech-magazine-redesign
- MIT TR redesign (Typeroom): https://www.typeroom.eu/article/pentagrams-beirut-redesigned-mit-s-heritage-oldest-magazine-world
- MIT TR native advertising policy: https://cdn.technologyreview.com/about/native-advertising
- MIT TR editorial guidelines: https://www.technologyreview.com/editorial-guidelines
- MIT TR help/paywall: https://www.technologyreview.com/help
- MIT TR newsletters: https://www.technologyreview.com/newsletters/
- MIT TR newsletter portfolio (ONA): https://awards.journalists.org/entries/mit-technology-review-newsletter-portfolio/
- MIT TR paywall profile (DCN): https://digitalcontentnext.org/?p=44929
- Upstatement / Technology Review case study: https://casestudies.upstatement.com/technology-review/
- Entrepreneur 2011 redesign: https://www.entrepreneur.com/money-finance/entrepreneurcom-redesign-launches-today/220189
- Entrepreneur 2017 magazine redesign: https://talkingbiznews.com/?p=83522
- Entrepreneur media kit 2027: https://www.entrepreneur.com/wp-content/uploads/sites/2/2026/11/2027_Entrepreneur_NationalMediaKit_LowRes.pdf
- Entrepreneur Leadership Network writer guidelines: https://www.entrepreneur.com/writers-guidelines
- Entrepreneur contributor guidelines: https://help.entrepreneur.com/en/knowledge/contributor-guidelines
- Entrepreneur ELN membership agreement: https://entrepreneur.com/leadership-network/membership-agreement
- Microsoft Source launch (Campaign): https://www.campaignlive.com/article/microsofts-frank-shaw-reimagining-comms-ai-world/1815084
- Microsoft Source behind the scenes (PRWeek): https://www.prweek.com/article/1812617/behind-scenes-microsofts-new-news-storytelling-platform-source
- Microsoft Source Asia example: https://news.microsoft.com/source/asia/features/three-everyday-ways-microsoft-365-copilot-can-support-journalists-in-the-newsroom/
- news.microsoft.com navigation: https://news.microsoft.com/en-hk/features/
- Microsoft comms AI measurement (PR Daily): https://prdaily.com/?p=342248
- Frank Shaw departure (GeekWire, 2026): https://www.geekwire.com/2026/microsoft-comms-chief-frank-shaw-to-exit-after-nearly-three-decades-shaping-the-companys-message/

### Regional
- Arabian Business media kit 2026: https://www.itp.com/wp-content/uploads/2026/01/Arabian-Business-Media-Kit-2026.pdf
- Arabian Business brand page: https://www.itp.com/brands/arabian-business
- Gulf Business (Wikipedia): https://en.wikipedia.com/wiki/Gulf_Business
- AGBI about: https://www.agbi.com/2022/04/about-us/
- AGBI closure report (Gulf Business): https://gulfbusiness.com/en/2026/news/agbi-to-close-as-parent-proposes-withdrawing-funding-in-2027/
- Wamda articles: https://www.wamda.com/en/articles
- Magnitt Qatar VC report 2025: https://www.magnitt.com/research/2025-Qatar-Venture-Capital-Report-51024
- Forbes Middle East about: https://www.forbesmiddleeast.com/pages/about-us
- Entrepreneur Middle East: https://mena.entrepreneur.com/magazine
- MIT TR Arabia launch (Gulf News): https://gulfnews.com/news/uae/education/hamdan-launches-arabic-mit-technology-review-1.2252811
- Haykal Media → Majarra (Arab News): https://arabnews.pk/node/1830536/corporate-news
- Inc. Arabia: https://mid-east.info/inc-arabia-partners-with-entarabi-to-empower-arab-startups/
- The Peninsula (Wikipedia): https://en.wikipedia.com/wiki/The_Peninsula_Qatar
- Al Sharq (Wikipedia): https://en.wikipedia.com/wiki/Al_Sharq
- Lusail launch (The Peninsula): https://thepeninsulaqatar.com/article/15/02/2016/Dar-Al-Sharq-launches-Lusail-daily
- Gulf Times about: https://www.gulf-times.com/about
- Qatar Tribune (Wikipedia): https://Www.wikipedia.org/wiki/Qatar_Tribune
- Doha News new management: https://dohanews.co/doha-news-is-now-under-new-management/
- Doha News block (Arab News): https://www.arabnews.pk/node/1020931/science-technology
- Qatar news sites list (Feedspot): https://news.feedspot.com/qatar_news_websites/
- QNA, QDB VC 2025: https://qna.org.qa/en/News-Area/News/2026-2/1/qdb-venture-capital-investment-rises-81-in-2025
- Gulf Times on Qatar startup study: https://www.gulf-times.com/article/729499/business/qatar-startup-sector-enters-new-phase-of-growth-says-study/amp
- Oxford Business Group on TASMU: https://oxfordbusinessgroup.com/reports/qatar/2026-report/ict/beyond-incubation-a-maturing-innovation-ecosystem-is-shifting-its-focus-from-creating-start-ups-to-scaling-them-commercially-analysis/
- QDB Startup Ecosystem Star: https://www.qdb.qa/about/news/news/startup-ecosystem-star-2025
- Reuters Institute Digital News Report 2025: https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/overview-and-key-findings-2025-digital-news-report
- W3C Arabic script gap analysis (2025): https://www.w3.org/TR/2025/DNOTE-alreq-gap-20250402
- W3C bidi tutorial: https://www.w3.org/International/tutorials/bidi-xhtml/Overview.en
- Arabic web design (Creative Bloq): https://creativebloq.com/web-design/arabic-91412873
- Arabic UX basics (freeCodeCamp): https://www.freecodecamp.org/news/designing-for-the-arab-user-basic-arabic-ux-for-business-6ff29d4c7c60/

### Corporate newsrooms and design references
- Shopify Engineering: https://shopify.engineering/work-with-us
- Siemens press: https://www.siemens.com/global/en/company/press.html
- Stripe press: https://stripe.com/press
- Google Sans Flex: https://design.google/library/google-sans-flex-font
- Brand newsroom guidance (Stacker): https://stacker.com/blog/former-journalists-how-to-build-a-brand-newsroom?hs_amp=true
- Brand journalism critique (EBSCO): https://ebsco.com/research-starters/marketing/brand-journalism
- Newsroom credibility (pr.co): https://pr.co/blog/how-to-use-an-online-newsroom-to-communicate-directly-with-your-audience
- The Atlantic redesign (AIGA): https://eyeondesign.aiga.org/the-atlantics-redesign-bucks-minimalist-trends-to-revisit-its-storied-162-year-history/
- Atlantic Condensed (MCKL): https://mckltype.com/custom/atlantic
- Financier (Klim): https://klim.co.nz/blog/financier-design-information/
- FT website 2017 (Fonts In Use): https://fontsinuse.com/uses/16399/financial-times-website-2017
- Bloomberg 2015 redesign (Newscast Studio): https://www.newscaststudio.com/2015/01/29/bloomberg-redesigns-main-website
- Semafor launch (Nieman Lab): https://www.niemanlab.org/2022/10/the-media-startup-semafor-launches-with-a-more-honest-article-format-and-lots-of-global-ambition/
- Semaform explained: https://semafor.com/article/10/18/2022/what-is-a-semaform-anyway-and-why-should-you-care
- Rest of World style guide: https://restofworld.org/2025/visual-identiy-principles-style-guide/
- Rest of World style guide launch: https://restofworld.org/not-a-blog/visual-style-guide/
- The Markup style guide: https://design.themarkup.org/
- The Markup logotype (Type Supply): https://typesupply.com/portfolio/the-markup
- Upstatement on non-profit news sites: https://upstatement.com/blog/design-for-non-profit-news-websites-3-tips-for-a-successful-product-launch
- Nieman Lab new look (Oct 2026): https://www.niemanlab.org/2026/10/nieman-lab-has-a-new-look/
- SND results: https://snd.org/results/
- Readability (UX Planet): https://uxplanet.org/typographical-dilemmas-the-experiment-on-positive-online-reading-experience-78e2f1897109
- Readability (Designmodo): https://designmodo.com/text-readability/

### Trust, ethics, SEO
- The Trust Project: https://thetrustproject.org/
- Trust Project indicators (SCU): https://www.scu.edu/news-and-events/feature-stories/2017/stories/the-trust-project-helps-readers-identify-reliable-news.html
- JTI explainer (RSF): https://rsf.org/en/journalism-trust-initiative-tout-comprendre-%C3%A0-la-certification-des-m%C3%A9dias-d-information
- JTI about: https://journalismtrustinitiative.org/about
- CWA 17493: https://rsf.org/sites/default/files/cwa17493_0.pdf
- SPJ Code of Ethics: https://spj.org/ethicscode.asp
- Google helpful content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- E-E-A-T guide (Search Engine Land): https://searchengineland.com/guide/google-e-e-a-t-for-seo
- Google Article structured data: https://developers.google.com/search/docs/data-types/article
- Google news sitemaps: https://developers.google.com/search/docs/advanced/sitemaps/news-sitemap?hl=en
- Google Publisher Center article best practices: https://support.google.com/news/publisher-center/answer/9607104?hl=en-GB
- Gannett ends comments (Poynter): https://www.poynter.org/reporting-editing/2023/gannett-ends-news-website-comments-sections/
- AI-slop design tells: https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p ; https://www.925studios.co/blog/ai-slop-design-tells ; https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list
- washingtontoday.net search (no indexed results; nearest matches): https://www.washingtonexaminer.com/tag/Washington/page/170/ ; https://webrate.org/site/washingtondigitalnewspapers.org/
