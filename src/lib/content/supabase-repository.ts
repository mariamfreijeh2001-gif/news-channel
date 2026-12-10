import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { unstable_cache } from 'next/cache';
import { createAnonClient } from '@/lib/supabase/server';
import type { ContentRepository } from './repository';
import type {
  Article,
  ArticleSummary,
  Author,
  Category,
  Company,
  HomeData,
  ListOptions,
  Locale,
  MenuItem,
  Paginated,
  Review,
  SiteSettings,
  SocialAccount,
  SocialPost,
  StaticPage,
  Tag,
} from './types';
import { buildHome } from './shared';
import { defaultSettings } from './defaults';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;

const PUBLIC_COLUMNS = '*';

function mediaFromRow(r: Row | null | undefined, prefix = ''): Article['cover'] {
  if (!r || !r[`${prefix}url`]) return null;
  return {
    id: r[`${prefix}id`],
    url: r[`${prefix}url`],
    alt: r[`${prefix}alt`],
    altAr: r[`${prefix}alt_ar`],
    caption: r[`${prefix}caption`],
    credit: r[`${prefix}credit`],
    creditUrl: r[`${prefix}credit_url`],
    license: r[`${prefix}license`],
    width: r[`${prefix}width`],
    height: r[`${prefix}height`],
  };
}

function summaryFromView(r: Row): ArticleSummary {
  return {
    id: r.id,
    locale: r.locale,
    translationGroupId: r.translation_group_id,
    slug: r.slug,
    kicker: r.kicker,
    title: r.title,
    subtitle: r.subtitle,
    excerpt: r.excerpt,
    kind: r.kind,
    disclosure: r.disclosure,
    disclosureNote: r.disclosure_note,
    isFeatured: r.is_featured,
    isEditorsPick: r.is_editors_pick,
    isBreaking: r.is_breaking,
    readingMinutes: r.reading_minutes,
    publishedAt: r.published_at,
    updatedAt: r.updated_at,
    category: r.category_slug ? { slug: r.category_slug, name: r.category_name, nameAr: r.category_name_ar } : null,
    cover: r.cover_url
      ? {
          url: r.cover_url,
          alt: r.cover_alt,
          altAr: r.cover_alt_ar,
          caption: r.cover_caption,
          credit: r.cover_credit ?? r.cover_media_credit,
          width: r.cover_width,
          height: r.cover_height,
        }
      : null,
    authors: (r.authors ?? []).map((a: Row) => ({
      id: a.id, slug: a.slug, name: a.name, nameAr: a.name_ar, title: a.title, titleAr: a.title_ar, avatarUrl: a.avatar_url,
    })),
    tags: (r.tags ?? []).map((t: Row) => ({ slug: t.slug, name: t.name, nameAr: t.name_ar })),
    companies: (r.companies ?? []).map((c: Row) => ({ slug: c.slug, name: c.name, isAffiliated: c.is_affiliated })),
    viewCount: Number(r.view_count ?? 0),
    // numeric(3,1) arrives as a string from PostgREST.
    reviewScore: r.review_score == null ? null : Number(r.review_score),
    reviewVerdict: r.review_verdict ?? null,
    isSample: Boolean(r.is_sample),
  };
}

function categoryFromRow(r: Row): Category {
  return {
    id: r.id, slug: r.slug, name: r.name, nameAr: r.name_ar, description: r.description, descriptionAr: r.description_ar,
    sortOrder: r.sort_order, showInNav: r.show_in_nav, showOnHome: r.show_on_home, seoTitle: r.seo_title, seoDescription: r.seo_description,
  };
}

function authorFromRow(r: Row): Author {
  return {
    id: r.id, slug: r.slug, name: r.name, nameAr: r.name_ar, title: r.title, titleAr: r.title_ar,
    avatarUrl: r.avatar?.url ?? null, bio: r.bio, bioAr: r.bio_ar, links: r.links ?? [], isStaff: r.is_staff, emailPublic: r.email_public,
  };
}

function companyFromRow(r: Row): Company {
  return {
    id: r.id, slug: r.slug, name: r.name, nameAr: r.name_ar, kind: r.kind, status: r.status,
    parentSlug: r.parent?.slug ?? null, tagline: r.tagline, taglineAr: r.tagline_ar, overviewHtml: r.overview_html,
    overviewHtmlAr: r.overview_html_ar, industry: r.industry, specialization: r.specialization, headquarters: r.headquarters,
    foundedYear: r.founded_year, websiteUrl: r.website_url, logo: mediaFromRow(r.logo), cover: mediaFromRow(r.cover),
    isAffiliated: r.is_affiliated, isFeatured: r.is_featured, sortOrder: r.sort_order,
    links: (r.company_links ?? []).map((l: Row) => ({ platform: l.platform, url: l.url, label: l.label, isVerified: l.is_verified })),
    updates: (r.company_updates ?? []).filter((u: Row) => u.is_public).map((u: Row) => ({
      id: u.id, title: u.title, titleAr: u.title_ar, bodyHtml: u.body_html, kind: u.kind, linkUrl: u.link_url, occurredOn: u.occurred_on,
    })),
    achievements: (r.company_achievements ?? []).filter((a: Row) => a.is_verified).map((a: Row) => ({
      title: a.title, titleAr: a.title_ar, description: a.description, achievedOn: a.achieved_on, evidenceUrl: a.evidence_url, isVerified: a.is_verified,
    })),
    gallery: (r.company_gallery ?? []).map((g: Row) => ({ ...mediaFromRow(g.media), caption: g.caption ?? g.media?.caption })).filter((m: Row) => m.url),
    seoTitle: r.seo_title, seoDescription: r.seo_description,
  };
}

function reviewFromRow(r: Row): Review {
  return {
    id: r.id, kind: r.kind, locale: r.locale, companySlug: r.company?.slug ?? null, companyName: r.company?.name ?? null,
    articleSlug: r.article?.slug ?? null, headline: r.headline, body: r.body, rating: r.rating, authorName: r.author_name,
    authorTitle: r.author_title, authorOrganization: r.author_organization, authorPhotoUrl: r.photo?.url ?? null,
    externalUrl: r.external_url, externalOutlet: r.external_outlet, isVerified: r.is_verified, publishedAt: r.published_at,
    isFeatured: r.is_featured,
  };
}

const COMPANY_SELECT = `*, parent:companies!companies_parent_id_fkey(slug), logo:media!companies_logo_media_id_fkey(*), cover:media!companies_cover_media_id_fkey(*),
  company_links(*), company_updates(*), company_achievements(*), company_gallery(caption, sort_order, media(*))`;

export class SupabaseRepository implements ContentRepository {
  private client: SupabaseClient;
  constructor(client?: SupabaseClient) {
    this.client = client ?? createAnonClient();
  }

  getSettings = unstable_cache(
    async (): Promise<SiteSettings> => {
      const { data } = await this.client.from('site_settings').select('key, value');
      const merged: Record<string, unknown> = { ...defaultSettings };
      for (const row of data ?? []) {
        if (row.key.startsWith('site.')) merged[row.key.slice(5)] = row.value;
      }
      return merged as unknown as SiteSettings;
    },
    ['site-settings'],
    { tags: ['settings'], revalidate: 300 },
  );

  async getMenu(location: string): Promise<MenuItem[]> {
    const { data } = await this.client.from('menus').select('items').eq('location', location).maybeSingle();
    return (data?.items as MenuItem[]) ?? [];
  }

  async getSocialAccounts(): Promise<SocialAccount[]> {
    const { data } = await this.client.from('social_accounts').select('*').order('sort_order');
    return (data ?? []).map((r: Row) => ({
      platform: r.platform, handle: r.handle, url: r.url, label: r.label, showInHeader: r.show_in_header, showInFooter: r.show_in_footer,
    }));
  }

  private publishedQuery(locale?: Locale) {
    let q = this.client.from('published_articles').select(PUBLIC_COLUMNS).order('published_at', { ascending: false });
    if (locale) q = q.eq('locale', locale);
    return q;
  }

  async getHome(locale: Locale): Promise<HomeData> {
    const [{ data: rows }, categories, companies, reviews, socialPosts, trending, placements] = await Promise.all([
      this.publishedQuery(locale).limit(60),
      this.listCategories(),
      this.listCompanies(),
      this.listReviews({ locale, limit: 6 }),
      this.listSocialPosts(4),
      this.getTrending(locale, 6),
      this.client.from('placements').select('slot, position, article_id').eq('locale', locale).order('position'),
    ]);
    const articles = (rows ?? []).map(summaryFromView);
    const byId = new Map(articles.map((a) => [a.id, a]));
    const slot = (name: string) =>
      (placements.data ?? []).filter((p: Row) => p.slot === name && p.article_id && byId.has(p.article_id)).map((p: Row) => byId.get(p.article_id)!);
    return buildHome({
      locale, articles, categories, companies, reviews, socialPosts, trending,
      placements: { lead: slot('hero_lead')[0] ?? null, secondary: slot('hero_secondary'), picks: slot('editors_pick') },
    });
  }

  async listArticles(o: ListOptions): Promise<Paginated<ArticleSummary>> {
    const page = o.page ?? 1;
    const pageSize = o.pageSize ?? 12;
    let q = this.client
      .from('published_articles')
      .select(PUBLIC_COLUMNS, { count: 'exact' })
      .eq('locale', o.locale)
      .order('published_at', { ascending: false });
    if (o.category) q = q.eq('category_slug', o.category);
    if (o.kind) q = Array.isArray(o.kind) ? q.in('kind', o.kind) : q.eq('kind', o.kind);
    if (o.tag) q = q.contains('tags', JSON.stringify([{ slug: o.tag }]));
    if (o.author) q = q.contains('authors', JSON.stringify([{ slug: o.author }]));
    if (o.company) q = q.contains('companies', JSON.stringify([{ slug: o.company }]));
    if (o.exclude?.length) q = q.not('id', 'in', `(${o.exclude.join(',')})`);
    const { data, count } = await q.range((page - 1) * pageSize, page * pageSize - 1);
    const total = count ?? 0;
    return { items: (data ?? []).map(summaryFromView), total, page, pageSize, pageCount: Math.max(1, Math.ceil(total / pageSize)) };
  }

  private async hydrate(row: Row): Promise<Article> {
    const summary = summaryFromView(row);
    const [{ data: full }, { data: corrections }, { data: siblings }, { data: curated }] = await Promise.all([
      this.client.from('articles').select('body_html, word_count, seo_title, seo_description, canonical_url, noindex, sources, key_facts, last_corrected_at, review_pros, review_cons, og:media!articles_og_media_id_fkey(url)').eq('id', row.id).single(),
      this.client.from('corrections').select('note, note_ar, corrected_at').eq('article_id', row.id).order('corrected_at', { ascending: false }),
      this.client.from('published_articles').select('locale, slug').eq('translation_group_id', row.translation_group_id).neq('id', row.id),
      this.client.from('article_related').select('related_id, position').eq('article_id', row.id).order('position'),
    ]);
    let related: ArticleSummary[] = [];
    if (curated?.length) {
      const { data } = await this.client.from('published_articles').select(PUBLIC_COLUMNS).in('id', curated.map((c: Row) => c.related_id));
      related = (data ?? []).map(summaryFromView);
    } else {
      let q = this.client.from('published_articles').select(PUBLIC_COLUMNS).eq('locale', row.locale).neq('id', row.id).order('published_at', { ascending: false }).limit(4);
      if (row.category_slug) q = q.eq('category_slug', row.category_slug);
      const { data } = await q;
      related = (data ?? []).map(summaryFromView);
    }
    return {
      ...summary,
      bodyHtml: full?.body_html ?? '',
      wordCount: full?.word_count ?? 0,
      sources: full?.sources ?? [],
      keyFacts: full?.key_facts ?? [],
      seoTitle: full?.seo_title,
      seoDescription: full?.seo_description,
      canonicalUrl: full?.canonical_url,
      noindex: full?.noindex ?? false,
      lastCorrectedAt: full?.last_corrected_at,
      reviewPros: Array.isArray(full?.review_pros) ? (full.review_pros as string[]) : [],
      reviewCons: Array.isArray(full?.review_cons) ? (full.review_cons as string[]) : [],
      corrections: (corrections ?? []).map((c: Row) => ({ note: c.note, noteAr: c.note_ar, correctedAt: c.corrected_at })),
      translations: (siblings ?? []).map((s: Row) => ({ locale: s.locale, slug: s.slug })),
      related,
    };
  }

  async getArticle(locale: Locale, slug: string): Promise<Article | null> {
    const { data } = await this.client.from('published_articles').select(PUBLIC_COLUMNS).eq('locale', locale).eq('slug', slug).maybeSingle();
    return data ? this.hydrate(data) : null;
  }

  async getArticleById(id: string): Promise<Article | null> {
    const { data } = await this.client.from('published_articles').select(PUBLIC_COLUMNS).eq('id', id).maybeSingle();
    return data ? this.hydrate(data) : null;
  }

  async getTrending(locale: Locale, limit = 6): Promise<ArticleSummary[]> {
    const { data } = await this.client.rpc('trending_articles', { p_locale: locale, p_days: 7, p_limit: limit });
    const ids = (data ?? []).map((r: Row) => r.article_id);
    if (!ids.length) {
      const { data: fallback } = await this.client.from('published_articles').select(PUBLIC_COLUMNS).eq('locale', locale).order('view_count', { ascending: false }).limit(limit);
      return (fallback ?? []).map(summaryFromView);
    }
    const { data: rows } = await this.client.from('published_articles').select(PUBLIC_COLUMNS).in('id', ids);
    const byId = new Map((rows ?? []).map((r: Row) => [r.id, summaryFromView(r)]));
    return ids.map((id: string) => byId.get(id)).filter(Boolean) as ArticleSummary[];
  }

  async search(locale: Locale, query: string, limit = 20): Promise<ArticleSummary[]> {
    if (!query.trim()) return [];
    const { data } = await this.client.rpc('search_articles', { p_query: query, p_locale: locale, p_limit: limit });
    const ids = (data ?? []).map((r: Row) => r.id);
    if (!ids.length) return [];
    const { data: rows } = await this.client.from('published_articles').select(PUBLIC_COLUMNS).in('id', ids);
    const byId = new Map((rows ?? []).map((r: Row) => [r.id, summaryFromView(r)]));
    return ids.map((id: string) => byId.get(id)).filter(Boolean) as ArticleSummary[];
  }

  async listCategories(): Promise<Category[]> {
    const { data } = await this.client.from('categories').select('*').order('sort_order');
    return (data ?? []).map(categoryFromRow);
  }
  async getCategory(slug: string) {
    const { data } = await this.client.from('categories').select('*').eq('slug', slug).maybeSingle();
    return data ? categoryFromRow(data) : null;
  }
  async listTags(): Promise<Tag[]> {
    const { data } = await this.client.from('tags').select('slug, name, name_ar').order('name');
    return (data ?? []).map((t: Row) => ({ slug: t.slug, name: t.name, nameAr: t.name_ar }));
  }
  async getTag(slug: string) {
    const { data } = await this.client.from('tags').select('slug, name, name_ar').eq('slug', slug).maybeSingle();
    return data ? { slug: data.slug, name: data.name, nameAr: data.name_ar } : null;
  }
  async listAuthors(): Promise<Author[]> {
    const { data } = await this.client.from('authors').select('*, avatar:media(url)').eq('is_public', true).order('sort_order');
    return (data ?? []).map(authorFromRow);
  }
  async getAuthor(slug: string) {
    const { data } = await this.client.from('authors').select('*, avatar:media(url)').eq('slug', slug).maybeSingle();
    return data ? authorFromRow(data) : null;
  }
  async listCompanies(): Promise<Company[]> {
    const { data } = await this.client.from('companies').select(COMPANY_SELECT).eq('is_public', true).order('sort_order');
    return (data ?? []).map(companyFromRow);
  }
  async getCompany(slug: string) {
    const { data } = await this.client.from('companies').select(COMPANY_SELECT).eq('slug', slug).maybeSingle();
    return data ? companyFromRow(data) : null;
  }
  async listReviews(o: { kind?: string; company?: string; locale?: Locale; limit?: number } = {}): Promise<Review[]> {
    let q = this.client
      .from('reviews')
      .select('*, company:companies(slug, name), article:articles(slug), photo:media(url)')
      .eq('status', 'published')
      .order('is_featured', { ascending: false })
      .order('published_at', { ascending: false });
    if (o.kind) q = q.eq('kind', o.kind);
    if (o.locale) q = q.eq('locale', o.locale);
    if (o.company) q = q.eq('company.slug', o.company);
    if (o.limit) q = q.limit(o.limit);
    const { data } = await q;
    return (data ?? []).map(reviewFromRow);
  }
  async getPage(locale: Locale, slug: string): Promise<StaticPage | null> {
    const { data } = await this.client.from('pages').select('*').eq('slug', slug).eq('status', 'published').in('locale', [locale, 'en']);
    const row = (data ?? []).find((p: Row) => p.locale === locale) ?? (data ?? [])[0];
    return row ? pageFromRow(row) : null;
  }
  async listPages(locale: Locale) {
    const { data } = await this.client.from('pages').select('*').eq('status', 'published').eq('locale', locale).order('sort_order');
    return (data ?? []).map(pageFromRow);
  }
  async listSocialPosts(limit = 6): Promise<SocialPost[]> {
    const { data } = await this.client.from('social_posts').select('*, thumb:media(url)').eq('is_public', true).order('is_featured', { ascending: false }).order('posted_at', { ascending: false }).limit(limit);
    return (data ?? []).map((r: Row) => ({
      id: r.id, platform: r.platform, url: r.url, title: r.title, embedHtml: r.embed_html, thumbnailUrl: r.thumb?.url ?? null,
      companySlug: null, postedAt: r.posted_at, isFeatured: r.is_featured,
    }));
  }
  async getRedirect(p: string) {
    const { data } = await this.client.from('redirects').select('to_path, status_code').eq('from_path', p).eq('is_active', true).maybeSingle();
    return data ? { to: data.to_path, status: data.status_code } : null;
  }
  async listAllPublished(locale?: Locale) {
    const { data } = await this.publishedQuery(locale).limit(5000);
    return (data ?? []).map(summaryFromView);
  }
  async listNewsletterIssues(locale: Locale) {
    const { data } = await this.client.from('newsletter_issues').select('slug, subject, sent_at, preheader').eq('status', 'sent').eq('web_version', true).eq('locale', locale).order('sent_at', { ascending: false });
    return (data ?? []).map((r: Row) => ({ slug: r.slug, subject: r.subject, sentAt: r.sent_at, preheader: r.preheader }));
  }
  async getNewsletterIssue(slug: string) {
    const { data } = await this.client.from('newsletter_issues').select('slug, subject, sent_at, body_html, locale').eq('slug', slug).eq('status', 'sent').maybeSingle();
    return data ? { slug: data.slug, subject: data.subject, sentAt: data.sent_at, bodyHtml: data.body_html ?? '', locale: data.locale } : null;
  }
}

function pageFromRow(r: Row): StaticPage {
  return {
    slug: r.slug, locale: r.locale, title: r.title, subtitle: r.subtitle, bodyHtml: r.body_html ?? '',
    seoTitle: r.seo_title, seoDescription: r.seo_description, showInFooter: r.show_in_footer, sortOrder: r.sort_order, updatedAt: r.updated_at,
  };
}
