import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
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
import { buildHome, paginate, filterArticles, summarize } from './shared';

/**
 * Shape of content/generated/content.json, produced by `npm run content:build`.
 */
export interface SeedBundle {
  settings: SiteSettings;
  menus: Record<string, MenuItem[]>;
  socialAccounts: SocialAccount[];
  categories: Category[];
  tags: Tag[];
  authors: Author[];
  companies: Company[];
  articles: Article[];
  reviews: Review[];
  pages: StaticPage[];
  socialPosts: SocialPost[];
  redirects: { from: string; to: string; status: number }[];
  newsletterIssues: { slug: string; subject: string; sentAt: string; preheader?: string | null; bodyHtml: string; locale: Locale }[];
}

let bundlePromise: Promise<SeedBundle> | null = null;

async function loadBundle(): Promise<SeedBundle> {
  if (!bundlePromise) {
    bundlePromise = (async () => {
      const file = path.join(process.cwd(), 'content', 'generated', 'content.json');
      const raw = await readFile(file, 'utf8');
      return JSON.parse(raw) as SeedBundle;
    })();
  }
  return bundlePromise;
}

/**
 * The seed bundle is a static preview of the launch package, so by default it
 * shows every article regardless of its planned date. Set
 * SEED_HONOUR_DATES=true to hide articles whose published_at is in the future
 * (useful for rehearsing the launch schedule without a database).
 */
function isLive(a: Article, now = Date.now()): boolean {
  if (process.env.SEED_HONOUR_DATES !== 'true') return true;
  return new Date(a.publishedAt).getTime() <= now;
}

export class SeedRepository implements ContentRepository {
  async getSettings() {
    return (await loadBundle()).settings;
  }
  async getMenu(location: string) {
    return (await loadBundle()).menus[location] ?? [];
  }
  async getSocialAccounts() {
    return (await loadBundle()).socialAccounts;
  }
  private async published(locale?: Locale): Promise<Article[]> {
    const b = await loadBundle();
    return b.articles
      .filter((a) => isLive(a) && (!locale || a.locale === locale))
      .sort((x, y) => new Date(y.publishedAt).getTime() - new Date(x.publishedAt).getTime());
  }
  async getHome(locale: Locale): Promise<HomeData> {
    const b = await loadBundle();
    const articles = (await this.published(locale)).map(summarize);
    const trending = [...articles].sort((x, y) => y.viewCount - x.viewCount).slice(0, 6);
    return buildHome({
      locale,
      articles,
      categories: b.categories,
      companies: b.companies,
      reviews: b.reviews.filter((r) => r.locale === locale || locale === 'en'),
      socialPosts: b.socialPosts,
      trending,
    });
  }
  async listArticles(options: ListOptions): Promise<Paginated<ArticleSummary>> {
    const all = (await this.published(options.locale)).map(summarize);
    return paginate(filterArticles(all, options), options.page ?? 1, options.pageSize ?? 12);
  }
  async getArticle(locale: Locale, slug: string) {
    const all = await this.published();
    const article = all.find((a) => a.locale === locale && a.slug === slug) ?? null;
    if (!article) return null;
    const related = article.related.length
      ? article.related
      : all
          .filter((a) => a.id !== article.id && a.locale === locale)
          .map((a) => ({
            a,
            score:
              (a.category?.slug === article.category?.slug ? 2 : 0) +
              a.tags.filter((t) => article.tags.some((x) => x.slug === t.slug)).length,
          }))
          .sort((x, y) => y.score - x.score)
          .slice(0, 4)
          .map((x) => summarize(x.a));
    const translations = all
      .filter((a) => a.translationGroupId === article.translationGroupId && a.id !== article.id)
      .map((a) => ({ locale: a.locale, slug: a.slug }));
    return { ...article, related, translations };
  }
  async getArticleById(id: string) {
    const all = await this.published();
    const a = all.find((x) => x.id === id);
    return a ? this.getArticle(a.locale, a.slug) : null;
  }
  async getTrending(locale: Locale, limit = 6) {
    const all = (await this.published(locale)).map(summarize);
    return [...all].sort((x, y) => y.viewCount - x.viewCount).slice(0, limit);
  }
  async search(locale: Locale, query: string, limit = 20) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    const all = await this.published(locale);
    return all
      .map((a) => {
        const hay = `${a.title} ${a.subtitle ?? ''} ${a.excerpt ?? ''} ${a.bodyHtml.replace(/<[^>]+>/g, ' ')}`.toLowerCase();
        const score = terms.reduce((s, t) => s + (a.title.toLowerCase().includes(t) ? 3 : 0) + (hay.includes(t) ? 1 : 0), 0);
        return { a, score };
      })
      .filter((x) => x.score > 0)
      .sort((x, y) => y.score - x.score)
      .slice(0, limit)
      .map((x) => summarize(x.a));
  }
  async listCategories() {
    return [...(await loadBundle()).categories].sort((a, b) => a.sortOrder - b.sortOrder);
  }
  async getCategory(slug: string) {
    return (await loadBundle()).categories.find((c) => c.slug === slug) ?? null;
  }
  async listTags() {
    return (await loadBundle()).tags;
  }
  async getTag(slug: string) {
    return (await loadBundle()).tags.find((t) => t.slug === slug) ?? null;
  }
  async listAuthors() {
    return (await loadBundle()).authors;
  }
  async getAuthor(slug: string) {
    return (await loadBundle()).authors.find((a) => a.slug === slug) ?? null;
  }
  async listCompanies() {
    return [...(await loadBundle()).companies].sort((a, b) => a.sortOrder - b.sortOrder);
  }
  async getCompany(slug: string) {
    return (await loadBundle()).companies.find((c) => c.slug === slug) ?? null;
  }
  async listReviews(options: { kind?: string; company?: string; locale?: Locale; limit?: number } = {}) {
    const b = await loadBundle();
    let items = b.reviews;
    if (options.kind) items = items.filter((r) => r.kind === options.kind);
    if (options.company) items = items.filter((r) => r.companySlug === options.company);
    if (options.locale) items = items.filter((r) => r.locale === options.locale);
    return items.slice(0, options.limit ?? items.length);
  }
  async getPage(locale: Locale, slug: string) {
    const b = await loadBundle();
    return b.pages.find((p) => p.locale === locale && p.slug === slug) ?? b.pages.find((p) => p.locale === 'en' && p.slug === slug) ?? null;
  }
  async listPages(locale: Locale) {
    return (await loadBundle()).pages.filter((p) => p.locale === locale);
  }
  async listSocialPosts(limit = 6) {
    return (await loadBundle()).socialPosts.slice(0, limit);
  }
  async getRedirect(p: string) {
    const r = (await loadBundle()).redirects.find((x) => x.from === p);
    return r ? { to: r.to, status: r.status } : null;
  }
  async listAllPublished(locale?: Locale) {
    return (await this.published(locale)).map(summarize);
  }
  async listNewsletterIssues(locale: Locale) {
    return (await loadBundle()).newsletterIssues
      .filter((i) => i.locale === locale)
      .map(({ slug, subject, sentAt, preheader }) => ({ slug, subject, sentAt, preheader }));
  }
  async getNewsletterIssue(slug: string) {
    return (await loadBundle()).newsletterIssues.find((i) => i.slug === slug) ?? null;
  }
}
