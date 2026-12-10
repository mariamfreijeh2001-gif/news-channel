import type {
  Article,
  ArticleSummary,
  Category,
  Company,
  HomeData,
  ListOptions,
  Locale,
  Paginated,
  Review,
  SocialPost,
} from './types';

/** Strip the heavy fields from a full article. */
export function summarize(a: Article | ArticleSummary): ArticleSummary {
  const {
    id, locale, translationGroupId, slug, kicker, title, subtitle, excerpt, kind, disclosure,
    disclosureNote, isFeatured, isEditorsPick, isBreaking, readingMinutes, publishedAt, updatedAt,
    category, cover, authors, tags, companies, viewCount, reviewScore, reviewVerdict, isSample,
  } = a;
  return {
    id, locale, translationGroupId, slug, kicker, title, subtitle, excerpt, kind, disclosure,
    disclosureNote, isFeatured, isEditorsPick, isBreaking, readingMinutes, publishedAt, updatedAt,
    category, cover, authors, tags, companies, viewCount,
    reviewScore: reviewScore ?? null, reviewVerdict: reviewVerdict ?? null, isSample: isSample ?? false,
  };
}

export function paginate<T>(items: T[], page: number, pageSize: number): Paginated<T> {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  return { items: items.slice((current - 1) * pageSize, current * pageSize), total, page: current, pageSize, pageCount };
}

export function filterArticles(all: ArticleSummary[], o: ListOptions): ArticleSummary[] {
  let items = all;
  if (o.category) items = items.filter((a) => a.category?.slug === o.category);
  if (o.tag) items = items.filter((a) => a.tags.some((t) => t.slug === o.tag));
  if (o.author) items = items.filter((a) => a.authors.some((x) => x.slug === o.author));
  if (o.company) items = items.filter((a) => a.companies.some((c) => c.slug === o.company));
  if (o.kind) {
    const kinds = Array.isArray(o.kind) ? o.kind : [o.kind];
    items = items.filter((a) => kinds.includes(a.kind));
  }
  if (o.exclude?.length) items = items.filter((a) => !o.exclude!.includes(a.id));
  return items;
}

/**
 * Assembles the homepage from a list of published summaries. Shared by both
 * repositories so the editorial rules live in one place:
 *  1. The lead is the most recent featured story (else the newest).
 *  2. Secondary stories are the next featured ones, then the newest.
 *  3. Nothing appears twice above the fold.
 */
export function buildHome(input: {
  locale: Locale;
  articles: ArticleSummary[];
  categories: Category[];
  companies: Company[];
  reviews: Review[];
  socialPosts: SocialPost[];
  trending: ArticleSummary[];
  placements?: { lead?: ArticleSummary | null; secondary?: ArticleSummary[]; picks?: ArticleSummary[] };
}): HomeData {
  const { articles, categories } = input;
  const used = new Set<string>();
  const take = (list: ArticleSummary[], n: number) => {
    const out: ArticleSummary[] = [];
    for (const a of list) {
      if (out.length >= n) break;
      if (used.has(a.id)) continue;
      used.add(a.id);
      out.push(a);
    }
    return out;
  };

  const featured = articles.filter((a) => a.isFeatured);
  const lead = input.placements?.lead ?? take(featured.length ? featured : articles, 1)[0] ?? null;
  if (lead) used.add(lead.id);
  const secondary = input.placements?.secondary?.length
    ? input.placements.secondary
    : take([...featured, ...articles], 4);
  secondary.forEach((a) => used.add(a.id));

  const editorsPicks = input.placements?.picks?.length
    ? input.placements.picks
    : articles.filter((a) => a.isEditorsPick && !used.has(a.id)).slice(0, 5);

  const latest = articles.filter((a) => a.id !== lead?.id).slice(0, 8);

  const sections = categories
    .filter((c) => c.showOnHome)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((category) => ({
      category,
      articles: articles.filter((a) => a.category?.slug === category.slug).slice(0, 4),
    }))
    .filter((s) => s.articles.length > 0);

  return {
    lead,
    secondary,
    latest,
    editorsPicks,
    trending: input.trending,
    sections,
    interviews: articles.filter((a) => a.kind === 'interview').slice(0, 3),
    opinions: articles.filter((a) => a.kind === 'opinion').slice(0, 4),
    customerStories: articles.filter((a) => a.kind === 'customer_story').slice(0, 3),
    companies: input.companies.filter((c) => c.isFeatured).slice(0, 6),
    reviews: input.reviews.filter((r) => r.isFeatured).slice(0, 3),
    socialPosts: input.socialPosts.slice(0, 4),
  };
}
