---
slug: what-google-means-by-experience-expertise-and-trust-and-how-a-new-publication-builds-for-it
locale: en
title: What Google means by experience, expertise and trust, and how a new publication builds for it
subtitle: E-E-A-T is not a score and not a ranking factor. It is a description of what human raters look for, and Google has been unusually specific about what news sites should show. Here is what we are doing about it.
kicker: Explainer
excerpt: Google's guidelines for search quality raters describe experience, expertise, authoritativeness and trust. We explain what the documents say, what Google asks of news publishers, and how this publication is built to meet it.
kind: explainer
category: technology
tags: [e-e-a-t, seo, news-publishing, structured-data]
authors: [editorial-desk]
companies: []
disclosure: none
disclosure_note: This article describes the publication you are reading. Its editorial standards and ownership pages are linked from every page.
cover: null
status: draft
published_at: 2026-12-10T07:30:00+03:00
is_featured: false
is_editors_pick: false
seo_title: What Google means by E-E-A-T, and how we build for it
seo_description: "What Google's quality rater guidelines mean by experience, expertise, authoritativeness and trust, and how a new publication is built to meet them."
sources:
  - title: Creating helpful, reliable, people-first content
    url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    publisher: Google Search Central
  - title: Our latest update to the quality rater guidelines, E-A-T gets an extra E for Experience
    url: https://developers.google.com/search/blog/2022/12/google-raters-guidelines-e-e-a-t
    publisher: Google Search Central Blog
  - title: Search Quality Rater Guidelines, an overview
    url: https://services.google.com/fh/files/misc/hsw-sqrg.pdf
    publisher: Google
  - title: Google News policies
    url: https://support.google.com/news/publisher-center/answer/6204050
    publisher: Google Publisher Center Help
  - title: Understanding the sources behind Google News
    url: https://developers.google.com/search/blog/2021/06/google-news-sources
    publisher: Google Search Central Blog
  - title: Article (Article, NewsArticle, BlogPosting) structured data
    url: https://developers.google.com/search/docs/appearance/structured-data/article
    publisher: Google Search Central
  - title: Google publishes Google News transparency policy for publishers
    url: https://searchengineland.com/google-publishes-google-news-transparency-policy-for-publishers-349105
    publisher: Search Engine Land
  - title: An SEO guide to understanding E-E-A-T
    url: https://searchengineland.com/guide/google-e-e-a-t-for-seo
    publisher: Search Engine Land
key_facts:
  - label: Is E-E-A-T a ranking factor?
    value: No, by Google's own statement
    source: Google Search Central, Creating helpful, reliable, people-first content
  - label: When "Experience" was added to E-A-T
    value: December 2022
    source: Google Search Central Blog, 15 December 2022
review_notes: |
  - Confirm the current version date of the Search Quality Rater Guidelines PDF at publication (industry reports describe a September 2025 revision adding AI Overview and YMYL definitions; we did not verify it against the PDF).
  - The section "How this publication is built for it" describes intentions and the content model; before publication, check that the standards page, corrections policy, ownership page and author pages are actually live, and remove any item that is not.
  - Google's Article structured data guidance on ProfilePage for internal author pages comes from the Article documentation page cited; confirm wording.
  - Reports that Publisher Center no longer determines inclusion in Google News (from 2025) come from third parties; we have phrased this cautiously.
---
In December 2022 Google added a letter. Its guidelines for the human raters who assess search results had for years asked them to judge a page's *expertise, authoritativeness and trustworthiness*, shortened to E-A-T. The update put *experience* in front: evidence that whoever wrote the page had actually done, used or seen the thing they were writing about. Google's own blog post announcing the change allowed the acronym "Double-E-A-T, if you prefer".

Four years on, E-E-A-T is quoted in every search-marketing pitch, usually as though it were a number a website could raise. It is not. This article explains what the documents actually say, what Google separately asks of news publishers, and what a new publication like this one does about it, with the caveat that we are describing our own homework.

## What the documents say

The most precise statement is on Google's page for creators, "Creating helpful, reliable, people-first content". It says that E-E-A-T "itself isn't a specific ranking factor", that Google's systems use "a mix of signals" to identify content that appears to show these qualities, and that the four aspects are not all required: "some content might be helpful based on the experience it demonstrates, while other content might be helpful because of the expertise it shares."

Of the four, Google is explicit that trust matters most. The Search Quality Rater Guidelines, which Google publishes in full, call trust the most important member of the family, and treat the others as ways of earning it. The guidelines also define a category of pages they call YMYL, "Your Money or Your Life": topics that can seriously affect a person's health, financial stability or safety. Google's creator page says its systems "focus more on content that achieves high E-E-A-T" for such topics. A publication that covers medical software and personal data is writing YMYL content, whether it likes the label or not.

The raters themselves do not rank anything. Google's description of the programme is that raters' judgements are used to evaluate changes to the ranking systems, and that the systems use various signals as stand-ins for what a human would conclude. The guidelines are published so that creators can "self-assess", in Google's words, against the same criteria.

One concrete instruction does appear on the creator page: Google "strongly encourage[s]" accurate authorship information, "such as bylines to content where readers might expect it". That is the hinge between the abstract framework and the specific rules for news.

## What Google asks of news publishers

Google's news policies, published in its Publisher Center help pages, apply to its news surfaces: the News tab, news.google.com, Top Stories and Discover. They are more concrete than E-E-A-T. Under the heading of transparency, Google says it wants visitors to be able to tell who writes and publishes content, and that news sources should provide "clear dates and bylines, and information about the authors, publication and publisher". Search Engine Land's report on the policy when it was published lists the elements Google evaluates: publication date, author bylines, author bios, contact information and background on the publisher, company or network, assessed at both the site level and the article level.

The consequences are also stated. Content that breaks the policies may be removed from news surfaces; repeated or egregious violations can make a site ineligible for them, while the same pages may continue to appear elsewhere in Search if they comply with the general policies.

A 2021 post on Google's Search Central blog, "Understanding the sources behind Google News", describes how the company thinks about sources: originality, transparency about who is behind the content and the site's reputation among readers and other publications. Third-party reports since 2025 say Publisher Center no longer determines whether a publication appears in Google News at all; Google's own help pages say that using Publisher Center "isn't related to whether your content is eligible for news surfaces". Either way, eligibility is decided by the content and the site, not by a form.

## How the signals are made legible

Google cannot read a byline the way a person does unless the page says, in a machine-readable way, what a byline is. That is the role of structured data. Google's documentation for Article structured data, which covers the `Article`, `NewsArticle` and `BlogPosting` types, lists no required properties but recommends a set that amounts to a transparency checklist: `headline`, `image`, `datePublished`, `dateModified`, `author` with both `name` and `url`, and `publisher`. Every author presented on the page should appear in the markup, each in their own entry. Where the author's URL is an internal profile page, Google recommends marking that page up with profile-page structured data.

The documentation is careful about what this does. Structured data makes a page's claims legible; it does not make them true. A site that marks up a fabricated author has made its fabrication easier to find.

## How this publication is built for it

Washington Today is new, owned by a business group whose companies it also covers, and reported from Doha and Beirut. Each of those facts is a reason a rater, or a reader, might hesitate. Our answer is to make each one visible.

Every article carries a byline, a publication date and time with its zone, and a separate modified date that changes only on substantive edits. Articles about companies in our owner's group carry a disclosure label in the front matter and a sentence in the text, so the relationship is stated on the page where the reader is, not on a policy page they must find. Opinion is labelled as opinion and must be signed by a named person before it is published; the staff byline is not permitted on an argument.

Every article lists its sources with links, preferring primary documents: regulators, statutes, standards bodies, the companies' own published pages. Where a fact about one of the group's companies comes from internal material, the article says so. Where a claim could not be verified, it is left out or marked as unverified in the text.

The site is built to carry the pages Google's transparency policy names: a mission and editorial standards page, a corrections policy, an ownership and funding page, a contact page with a working editorial address, and a profile page for each author. The article markup is designed to use `NewsArticle` with `author.url` pointing to those profile pages, which carry profile-page markup in turn, and `publisher` pointing to the organisation page. Where any of those pages is not yet live at the time you read this, the gap is ours to close, and we would rather say so than imply otherwise.

None of this guarantees a place in anyone's Top Stories, and Google is clear that it is not meant to. It is the minimum that lets a reader, a rater or a ranking system check whether we are who we say we are. The part that cannot be marked up, whether the reporting is actually any good, is the part we will be judged on, and should be.
