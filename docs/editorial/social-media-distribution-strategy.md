# Social media distribution strategy

Status: v1, 2026-12-06. Owner: social lead (reports to the editor). Review monthly.
Source for platform API facts: `docs/study/research-notes-seo-and-tech.md` §B8 (checked 2026-12-06); OG rules from §A5.
Principle: social exists to bring the right readers to the article and the newsletter, not to win reach. Every post links to
a page we control or is a card that names the article. We never post a claim we would not print.

## 1. Platforms

| Platform | Audience role | Cadence (launch → steady) | Formats | Language | Automation (2026) |
|---|---|---|---|---|---|
| **LinkedIn company page** (primary) | Founders, clinic owners, CFOs, IT leads, policy people in Qatar/GCC/Lebanon; where our interviewees live | 1/day Sun–Thu → 1–2/day | Link post with OG card; quote card (1200×1200 or 1200×630); 5–7 slide carousel (PDF upload) of key facts; text-first "what we found" posts of 120–200 words | EN post; AR repost of the same story the next day when an AR version exists; never mixed in one post | Posting as the page via the Posts API needs the Community Management API product (application review, verified organisation, page-admin role, `w_organization_social`; tokens 60 days). Budget 2–4 weeks. Until approved: manual. |
| **Instagram** (business account) | Dentists, clinic staff, younger founders; Arabic-first audience in Lebanon and Qatar | 3/week → 5/week + Stories on publish days | Quote cards; 60-second explainer Reels (subtitled, no stock footage of patients); carousels of key facts; Stories with link sticker | AR and EN as separate posts; captions bilingual allowed (AR first) | Content Publishing API: 50 API posts per rolling 24 h; images JPEG at a public URL, ratio 4:5–1.91:1; no links in captions. Automate image cards only; Stories and Reels stay manual. |
| **Facebook page** | Lebanese and Qatari clinic owners and SMEs; older demographic; WhatsApp-adjacent | 1/day → 1/day | Link posts with OG preview (the most straightforward Meta channel); short native video | AR first on Facebook; EN second | `pages_manage_posts` + long-lived Page token; App Review + Business Verification (1–3 weeks). Automatable. |
| **X** | International tech press, GCC policy accounts, event hashtags (Web Summit, WHX) | 1/day → 2/day; live threads at events | Link post; screenshot thread (3–6 posts) walking through one chart or screen; quote | EN; AR only for Qatar policy items | Pay-per-use API by default since Feb 2026; a few posts/day costs single-digit USD/month, but pricing changes; confirm at developer.x.com before enabling. Reading timelines is expensive: use embedded timelines on-site, not the API. |
| **YouTube** | Search traffic for explainers; interview clips | 2/month → 4/month | 60-second vertical explainers (Shorts) cut from interviews; 8–12 minute interview edits; no AI narration, no AI faces | Subtitles in both languages on every video | Upload via Data API costs 1,600 of 10,000 daily units; manual upload is fine at this volume. On-site "latest videos" reads the uploads playlist (1 unit), cached an hour. |
| **WhatsApp Channel** (regional option) | Arabic-speaking clinic owners and staff; the channel most of our audience opens first | 3/week → 1/day, max 1/day | Headline + two sentences + link; voice-note-free; newsletter teaser Thursday | AR first; EN link in the same message | Not automatable: the WhatsApp Business API does not post to Channels. Manual from the admin phone. |
| **Telegram channel** (regional option) | Tech-savvy readers, Lebanese diaspora, developers | Mirror of the site feed, 1–3/day | Headline + excerpt + link; OG preview renders automatically | Two channels: EN and AR | Bot API posts for free; automate from the publish queue. |

Not opened at launch: TikTok (no suitable video pipeline yet; revisit in Q2), Threads (post manually from the Instagram account when convenient; no targets).

## 2. What to post from each article kind

| Kind | LinkedIn | Instagram | Facebook | X | WhatsApp/Telegram | YouTube |
|---|---|---|---|---|---|---|
| news / news brief | Link post, 1–2 sentence summary | Story only | Link post | Link post | Yes (same day) | No |
| analysis / feature | Text-first post with the three findings + link; carousel of 5 facts the next day | Carousel; quote card | Link post | Screenshot thread | Yes | Short if there is a chart to explain |
| explainer | Carousel of the checklist; repost monthly (evergreen) | Carousel; 60-s explainer Reel | Link post; repost monthly | Link + the one-line definition | Yes; pin for a week | 60-s explainer |
| interview | Quote card with the person's consented photo; link | Quote card + Reel clip (with consent) | Link post | Quote + link | Yes | Interview edit |
| opinion | Link post labelled "Opinion" with the author's name | Quote card labelled Opinion | Link post | Link | Yes | No |
| company_news / product_update (owned) | Link post; first line is the disclosure | Image card; disclosure in the caption's first line | Link post with disclosure | Link with disclosure | AR disclosure line first | No |
| customer_story (owned) | Link post with disclosure and the customer's consented quote only | Only with consent for social use (form Part 2, §4) | Same | Same | Same | Only with consent |
| event | Live thread (X), 3 LinkedIn posts/day max, Stories | Stories | 1 post/day | Live thread | Daily summary | Clips within 48 h |

Rules for owned items on social: the post text begins with "Disclosure: <Company> is owned by our publisher." No paid promotion
of owned items from the publication's accounts. Group companies may share our posts from their own accounts; we do not share theirs.

## 3. Arabic / English posting rules

- One language per post (captions may carry a one-line translation). Arabic posts link to the Arabic article when it exists, otherwise to the English article with the Arabic sentence "المقال بالإنجليزية".
- Arabic first on Facebook, WhatsApp and Instagram; English first on LinkedIn and X.
- Arabic cards use the Arabic display font from the site's design tokens; never machine-translated text on a card without the Arabic editor's sign-off.
- Transliterate product names as the companies do (Clinic Manager stays Latin in Arabic text).
- Numbers in Arabic posts follow the style guide: Western digits; QAR before the number.

## 4. UTM conventions

Append to every link we post; never to links inside articles. Lower-case, hyphens, no spaces.

```
utm_source   = linkedin | instagram | facebook | x | youtube | whatsapp | telegram | newsletter
utm_medium   = social | social-paid | email | referral
utm_campaign = <yyyy-mm>-<slug-short>        e.g. 2026-12-launch, 2027-01-web-summit, 2026-12-rls-explainer
utm_content  = <format>-<lang>-<variant>     e.g. carousel-en-a, quote-ar, link-en, story-ar
```

Newsletter links: `utm_source=newsletter&utm_medium=email&utm_campaign=briefing-01`. Short links go through the site's own
`/go/<code>` redirect (logged), not a third-party shortener. The OG `og:url` stays canonical (no UTM) so shares collapse to one URL.

## 5. OG image rules

- 1200×630 px, 1.91:1, JPEG or PNG under 300 KB; keep the headline inside the central 1200×600 safe area (clients crop to 1:1 or 2:1).
- Generated by the site (`opengraph-image.tsx`): headline overlay (max 2 lines EN, 2 lines AR with proper Arabic shaping and `direction: rtl`), kicker, wordmark, and for owned items the word "Disclosed" in the kicker. Photographs only when licensed; otherwise the typographic card.
- Never a logo alone as `og:image` (Discover demotes generic images; Google's large-image guidance: https://developers.google.com/search/docs/appearance/google-discover). Article hero images ≥ 1200 px wide with `max-image-preview:large`.
- Instagram needs a separate 1080×1350 (4:5) export; WhatsApp previews prefer < 600 KB.
- After editing a headline, refresh caches: LinkedIn Post Inspector, Facebook Sharing Debugger. X has no debugger (about 7 days).

## 6. Hashtags, mentions, community

- Hashtags: at most two per post, and only functional ones (`#WebSummitQatar`, `#WHXDubai`, `#Qatar`, `#Lebanon`). None on LinkedIn text-first posts. No hashtag walls on Instagram.
- Mentions: tag the organisation or person only when they are in the story and consented to be named; never tag a patient or a clinic that asked for anonymity.
- Community rules (pinned on each account, in EN and AR): we reply to questions within one working day; we delete spam, abuse, medical advice requests (we point to a clinician), and anything naming a patient; we do not delete criticism; corrections are posted as replies to the original post and in the site's corrections log.
- Moderation log: who hid or deleted what, and why, kept in the editorial archive.
- Staff personal accounts: may share stories; must say they work for the publication when discussing it; never post about group products as if independent.

## 7. What is automatable in 2026 and what stays manual

| Automated from the publish queue (`social_posts` table, cron) | Manual |
|---|---|
| Facebook Page link posts (after App Review) | WhatsApp Channel (no API for Channels) |
| LinkedIn Page link posts (after Community Management API approval; expect Development-tier limits at first) | LinkedIn carousels (PDF), text-first posts, comments and replies |
| Telegram EN and AR channels (Bot API) | Instagram Stories, Reels, carousels; all replies |
| X link posts (pay-per-use; keep volume low; enable only after pricing is confirmed) | X live threads at events |
| Instagram single-image cards (≤ 50/day cap is irrelevant at our volume; no link possible) | YouTube uploads (manual at < 4/month) |
| OG image generation; UTM appending; AR/EN templates per network | Everything involving a person's photo or quote (consent check first) |

Until API approvals land, the social lead posts manually from a weekly sheet generated by the queue (text, image URL, UTM link). Nothing is scheduled to post without a human having read the final article.

## 8. Weekly posting template (steady state, Sun–Thu; Ramadan: evening slots after ~18:30 AST)

| Day | 09:00 | 12:00 | 17:00 |
|---|---|---|---|
| Sun | LinkedIn: week-ahead note (what we are reporting, one question for readers) | Telegram/WhatsApp: best explainer of last week (AR) | Instagram: carousel (AR) |
| Tue | LinkedIn + Facebook + X: today's original | Instagram quote card; WhatsApp: The Briefing teaser | X: screenshot thread on the analysis |
| Wed | LinkedIn + Facebook + X: today's original | Telegram: brief | Instagram Reel (60-s explainer) |
| Thu | LinkedIn + Facebook + X: today's original (AR versions on Facebook) | WhatsApp/Telegram: الموجز teaser | LinkedIn carousel of the week's explainer |
| Mon | news brief links as they publish | Facebook: AR repost of Tuesday's story | YouTube Short (fortnightly) |

Fri–Sat: no scheduled posts; replies only.

## 9. Launch week plan (7–13 December 2026)

| Day | Action |
|---|---|
| Mon 7 Dec | Accounts live with bios in EN and AR, standards link, pinned community rules; OG images checked with Sharing Debugger and Post Inspector; UTM sheet ready. GITEX Global opens in Dubai (7–11 Dec): follow the hashtag, no posts yet. |
| Tue 8 Dec (launch) | 08:00 site live. 09:00 LinkedIn text-first post from the editor: what we are, who owns us, the rules (link to #26). 10:00 Facebook/X/Telegram: #27. 12:00 Instagram carousel "Five rules we set ourselves" (EN) + Story. 14:00 LinkedIn: #1 analysis with three findings. 17:00 WhatsApp Channel first message (AR) with the two launch pieces. Group companies' accounts (PETIC Holding's, once confirmed) may share the editor's post; we do not share theirs. |
| Wed 9 Dec | 09:00 The Briefing #1 goes out; LinkedIn/X: #11 with a key-facts carousel; Facebook AR: #27. 17:00 X thread on #3. |
| Thu 10 Dec | LinkedIn/Facebook/X: #22 and #12. One GITEX news brief posted everywhere. Instagram Reel: RLS in 60 seconds (script from the explainer, read by a staff member, subtitled). |
| Fri–Sat | Replies only. Collect questions for the Sunday planning meeting. |
| Sun 13 Dec | Launch-week numbers reviewed (section 10); fix broken OG previews; schedule week 2 from the sheet. |

## 10. Measurement

Weekly (Thursday retro) and monthly (first Sunday), from the site's analytics (UTM) and each platform's native insights:

| Metric | Definition | Launch-month target | Why |
|---|---|---|---|
| Social sessions | sessions with utm_medium=social | 20–30 % of all sessions | Share of traffic we bring ourselves |
| Click-through to site per post | link clicks / impressions, per platform | LinkedIn ≥ 1.5 %, Facebook ≥ 1 % | Tells us which formats earn the click |
| Newsletter sign-ups from social | sign-ups with social UTM | 40 in December | The list is the asset |
| Followers | LinkedIn page, Instagram, WhatsApp Channel | LinkedIn 300, Instagram 200, WhatsApp 150 by 31 Dec | Floors only |
| Replies and questions | comments and DMs that are questions | 10/week, each answered within 1 working day | Source of story ideas |
| Owned-item share | posts about group companies / all posts | ≤ 25 % | Credibility guardrail |
| Corrections on social | corrections posted as replies | 100 % of site corrections mirrored within 24 h | Trust |

Report format: one table per platform in the monthly KPI note (`docs/editorial/`), with the three posts that performed best and the one that performed worst, and a decision for each.
