import 'server-only';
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

/**
 * Every read the public site performs goes through this interface.
 *
 * Two implementations exist:
 *  - SupabaseRepository: production. Reads published rows through the anon key,
 *    so Row Level Security is the final gate.
 *  - SeedRepository: reads the committed seed content (content/generated).
 *    Used for previews, tests and local development without a database.
 *
 * CONTENT_SOURCE=seed selects the seed implementation; anything else selects
 * Supabase (falling back to seed when the Supabase env vars are absent so a
 * fresh checkout still renders).
 */
export interface ContentRepository {
  getSettings(): Promise<SiteSettings>;
  getMenu(location: string): Promise<MenuItem[]>;
  getSocialAccounts(): Promise<SocialAccount[]>;
  getHome(locale: Locale): Promise<HomeData>;
  listArticles(options: ListOptions): Promise<Paginated<ArticleSummary>>;
  getArticle(locale: Locale, slug: string): Promise<Article | null>;
  getArticleById(id: string): Promise<Article | null>;
  getTrending(locale: Locale, limit?: number): Promise<ArticleSummary[]>;
  search(locale: Locale, query: string, limit?: number): Promise<ArticleSummary[]>;
  listCategories(): Promise<Category[]>;
  getCategory(slug: string): Promise<Category | null>;
  listTags(): Promise<Tag[]>;
  getTag(slug: string): Promise<Tag | null>;
  listAuthors(): Promise<Author[]>;
  getAuthor(slug: string): Promise<Author | null>;
  listCompanies(): Promise<Company[]>;
  getCompany(slug: string): Promise<Company | null>;
  listReviews(options?: { kind?: string; company?: string; locale?: Locale; limit?: number }): Promise<Review[]>;
  getPage(locale: Locale, slug: string): Promise<StaticPage | null>;
  listPages(locale: Locale): Promise<StaticPage[]>;
  listSocialPosts(limit?: number): Promise<SocialPost[]>;
  getRedirect(path: string): Promise<{ to: string; status: number } | null>;
  /** All published article slugs, for sitemaps and static params. */
  listAllPublished(locale?: Locale): Promise<ArticleSummary[]>;
  listNewsletterIssues(locale: Locale): Promise<{ slug: string; subject: string; sentAt: string; preheader?: string | null }[]>;
  getNewsletterIssue(slug: string): Promise<{ slug: string; subject: string; sentAt: string; bodyHtml: string; locale: Locale } | null>;
}

export function contentSource(): 'seed' | 'supabase' {
  if (process.env.CONTENT_SOURCE === 'seed') return 'seed';
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return 'seed';
  }
  return 'supabase';
}

let cached: ContentRepository | null = null;

export async function getRepository(): Promise<ContentRepository> {
  if (cached) return cached;
  if (contentSource() === 'seed') {
    const { SeedRepository } = await import('./seed-repository');
    cached = new SeedRepository();
  } else {
    const { SupabaseRepository } = await import('./supabase-repository');
    cached = new SupabaseRepository();
  }
  return cached;
}
