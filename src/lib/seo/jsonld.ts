import type { Article, ArticleSummary, Author, Company, Locale, SiteSettings } from '@/lib/content/types';
import { absoluteUrl, articlePath, stripHtml } from '@/lib/utils';

type JsonLd = Record<string, unknown>;

export function organizationLd(settings: SiteSettings, locale: Locale, sameAs: string[] = []): JsonLd {
  const name = locale === 'ar' ? settings.nameAr : settings.name;
  return {
    '@type': 'NewsMediaOrganization',
    '@id': `${absoluteUrl('/')}#organization`,
    name,
    alternateName: locale === 'ar' ? settings.name : settings.nameAr,
    url: absoluteUrl('/'),
    logo: settings.logoUrl ? { '@type': 'ImageObject', url: absoluteUrl(settings.logoUrl), width: 600, height: 60 } : undefined,
    sameAs,
    foundingDate: String(settings.foundedYear),
    address: settings.address ? { '@type': 'PostalAddress', addressLocality: 'Doha', addressCountry: 'QA' } : undefined,
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'editorial', email: settings.editorialEmail }],
    publishingPrinciples: absoluteUrl('/about/editorial-standards', locale),
    correctionsPolicy: absoluteUrl('/about/corrections', locale),
    ownershipFundingInfo: absoluteUrl('/about/ownership', locale),
    masthead: absoluteUrl('/authors', locale),
    ethicsPolicy: absoluteUrl('/about/editorial-standards', locale),
    diversityPolicy: undefined,
    actionableFeedbackPolicy: absoluteUrl('/submit?kind=correction_request', locale),
  };
}

export function websiteLd(settings: SiteSettings, locale: Locale): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${absoluteUrl('/')}#website`,
    url: absoluteUrl('/', locale),
    name: locale === 'ar' ? settings.nameAr : settings.name,
    inLanguage: locale === 'ar' ? 'ar' : 'en',
    publisher: { '@id': `${absoluteUrl('/')}#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${absoluteUrl('/search', locale)}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function articleLd(article: Article, settings: SiteSettings): JsonLd {
  const url = absoluteUrl(articlePath(article), article.locale);
  const isNews = ['news', 'company_news', 'product_update', 'event'].includes(article.kind);
  const image = article.cover?.url ? [absoluteUrl(article.cover.url)] : [];
  // Three crops are served by the dynamic OG route for Google's aspect-ratio guidance.
  const ogBase = `${url}/opengraph-image`;
  return {
    '@type': isNews ? 'NewsArticle' : article.kind === 'opinion' ? 'OpinionNewsArticle' : 'Article',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: article.title.slice(0, 110),
    alternativeHeadline: article.subtitle ?? undefined,
    description: article.excerpt ?? undefined,
    image: [...image, ogBase],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: article.locale,
    articleSection: article.category?.name,
    keywords: article.tags.map((t) => t.name).join(', ') || undefined,
    wordCount: article.wordCount,
    timeRequired: `PT${article.readingMinutes}M`,
    isAccessibleForFree: true,
    author: article.authors.map((a) => ({
      '@type': a.slug === 'editorial-desk' ? 'Organization' : 'Person',
      name: a.name,
      url: absoluteUrl(`/authors/${a.slug}`, article.locale),
      jobTitle: a.title ?? undefined,
    })),
    publisher: { '@id': `${absoluteUrl('/')}#organization` },
    about: article.companies.map((c) => ({ '@type': 'Organization', name: c.name, url: absoluteUrl(`/companies/${c.slug}`, article.locale) })),
    citation: article.sources.filter((s) => s.url).map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url, publisher: s.publisher ? { '@type': 'Organization', name: s.publisher } : undefined })),
    correction: article.corrections.map((c) => ({ '@type': 'CorrectionComment', text: c.note, datePublished: c.correctedAt })),
    ...(article.disclosure === 'sponsored' ? { sponsor: { '@type': 'Organization', name: article.disclosureNote ?? 'Sponsor' } } : {}),
    ...(article.disclosure === 'owned'
      ? { mentions: article.companies.map((c) => ({ '@type': 'Organization', name: c.name })), creditText: `Disclosure: ${settings.ownedDisclosure}` }
      : {}),
  };
}

/**
 * schema.org Review for editorial product reviews (kind "review"). The item
 * reviewed is the first linked company (as a SoftwareApplication, which is
 * what the group's products are) or, failing that, a Product named from the
 * headline. Returns undefined for anything that is not a scored review.
 */
export function reviewLd(article: Article, settings: SiteSettings): JsonLd | undefined {
  if (article.kind !== 'review' || article.reviewScore == null) return undefined;
  const url = absoluteUrl(articlePath(article), article.locale);
  const company = article.companies[0];
  const noteList = (items: string[] | undefined) =>
    items?.length ? { '@type': 'ItemList', itemListElement: items.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })) } : undefined;
  return {
    '@type': 'Review',
    '@id': `${url}#review`,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    name: article.title.slice(0, 110),
    headline: article.title.slice(0, 110),
    reviewBody: article.reviewVerdict ?? article.excerpt ?? undefined,
    description: article.excerpt ?? undefined,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: article.locale,
    image: article.cover?.url ? absoluteUrl(article.cover.url) : undefined,
    author: article.authors.map((a) => ({
      '@type': a.slug === 'editorial-desk' ? 'Organization' : 'Person',
      name: a.name,
      url: absoluteUrl(`/authors/${a.slug}`, article.locale),
    })),
    publisher: { '@id': `${absoluteUrl('/')}#organization` },
    itemReviewed: company
      ? { '@type': 'SoftwareApplication', name: company.name, url: absoluteUrl(`/companies/${company.slug}`, article.locale), applicationCategory: 'BusinessApplication', operatingSystem: 'Web' }
      : { '@type': 'Product', name: article.title.replace(/^(review|مراجعة)\s*[:：-]\s*/i, '').slice(0, 110) },
    reviewRating: { '@type': 'Rating', ratingValue: article.reviewScore, bestRating: 10, worstRating: 0 },
    positiveNotes: noteList(article.reviewPros),
    negativeNotes: noteList(article.reviewCons),
    ...(article.disclosure === 'owned' && company
      ? { creditText: `Disclosure: ${settings.ownedDisclosure}` }
      : {}),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[], locale: Locale): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path, locale) })),
  };
}

export function personLd(author: Author, articles: ArticleSummary[], locale: Locale): JsonLd {
  return {
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': author.slug === 'editorial-desk' ? 'Organization' : 'Person',
      name: author.name,
      jobTitle: author.title ?? undefined,
      description: author.bio ?? undefined,
      image: author.avatarUrl ? absoluteUrl(author.avatarUrl) : undefined,
      url: absoluteUrl(`/authors/${author.slug}`, locale),
      sameAs: author.links.map((l) => l.url),
      worksFor: author.isStaff ? { '@id': `${absoluteUrl('/')}#organization` } : undefined,
    },
    hasPart: articles.slice(0, 20).map((a) => ({ '@type': 'Article', headline: a.title, url: absoluteUrl(articlePath(a), locale), datePublished: a.publishedAt })),
  };
}

export function companyLd(company: Company, locale: Locale): JsonLd {
  const isProduct = company.kind === 'product';
  return {
    '@type': isProduct ? 'SoftwareApplication' : 'Organization',
    name: company.name,
    alternateName: company.nameAr ?? undefined,
    url: company.websiteUrl || absoluteUrl(`/companies/${company.slug}`, locale),
    description: company.tagline ?? (company.overviewHtml ? stripHtml(company.overviewHtml).slice(0, 300) : undefined),
    logo: company.logo?.url ? absoluteUrl(company.logo.url) : undefined,
    image: company.cover?.url ? absoluteUrl(company.cover.url) : undefined,
    sameAs: company.links.map((l) => l.url),
    foundingDate: company.foundedYear ? String(company.foundedYear) : undefined,
    ...(isProduct ? { applicationCategory: 'BusinessApplication', operatingSystem: 'Web' } : {}),
    ...(company.parentSlug ? { parentOrganization: { '@type': 'Organization', url: absoluteUrl(`/companies/${company.parentSlug}`, locale) } } : {}),
  };
}

export function itemListLd(items: ArticleSummary[], locale: Locale, name: string): JsonLd {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: items.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(articlePath(a), locale), name: a.title })),
  };
}

/** Wrap one or more nodes in a @graph document. */
export function graph(...nodes: (JsonLd | undefined)[]): JsonLd {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
