/**
 * Domain types shared by the public site, the CMS and the seed pipeline.
 * They mirror the database schema in supabase/migrations but only expose what
 * the UI needs. Private fields (emails, IP hashes, internal notes) never
 * appear here on purpose.
 */
export type Locale = 'en' | 'ar';

export type ArticleKind =
  | 'news'
  | 'feature'
  | 'analysis'
  | 'explainer'
  | 'interview'
  | 'opinion'
  | 'company_news'
  | 'customer_story'
  | 'product_update'
  | 'event'
  | 'review';

export type ArticleStatus =
  | 'draft'
  | 'in_review'
  | 'changes_requested'
  | 'approved'
  | 'scheduled'
  | 'published'
  | 'archived';

export type Disclosure = 'none' | 'owned' | 'sponsored' | 'affiliate' | 'partner';

export interface MediaAsset {
  id?: string;
  url: string;
  alt?: string | null;
  altAr?: string | null;
  caption?: string | null;
  credit?: string | null;
  creditUrl?: string | null;
  license?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface AuthorSummary {
  id?: string;
  slug: string;
  name: string;
  nameAr?: string | null;
  title?: string | null;
  titleAr?: string | null;
  avatarUrl?: string | null;
}

export interface Author extends AuthorSummary {
  bio?: string | null;
  bioAr?: string | null;
  links: { platform: string; url: string }[];
  isStaff: boolean;
  emailPublic?: string | null;
}

export interface Category {
  id?: string;
  slug: string;
  name: string;
  nameAr?: string | null;
  description?: string | null;
  descriptionAr?: string | null;
  sortOrder: number;
  showInNav: boolean;
  showOnHome: boolean;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface Tag {
  slug: string;
  name: string;
  nameAr?: string | null;
}

export interface Source {
  title: string;
  url?: string;
  publisher?: string;
  accessed?: string;
}

export interface KeyFact {
  label: string;
  value: string;
  source?: string;
}

export interface CompanyRef {
  slug: string;
  name: string;
  isAffiliated: boolean;
}

export interface ArticleSummary {
  id: string;
  locale: Locale;
  translationGroupId: string;
  slug: string;
  kicker?: string | null;
  title: string;
  subtitle?: string | null;
  excerpt?: string | null;
  kind: ArticleKind;
  disclosure: Disclosure;
  disclosureNote?: string | null;
  isFeatured: boolean;
  isEditorsPick: boolean;
  isBreaking: boolean;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  category?: Pick<Category, 'slug' | 'name' | 'nameAr'> | null;
  cover?: MediaAsset | null;
  authors: AuthorSummary[];
  tags: Tag[];
  companies: CompanyRef[];
  viewCount: number;
  /** Editorial product review score, 0–10 with one decimal; only for kind 'review'. */
  reviewScore?: number | null;
  /** One-line verdict shown with the score. */
  reviewVerdict?: string | null;
  /** Labelled demonstration content that must be replaced before launch. */
  isSample?: boolean;
}

export interface Article extends ArticleSummary {
  /** Review pros/cons lists; only for kind 'review'. */
  reviewPros?: string[];
  reviewCons?: string[];
  bodyHtml: string;
  wordCount: number;
  sources: Source[];
  keyFacts: KeyFact[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  canonicalUrl?: string | null;
  noindex: boolean;
  lastCorrectedAt?: string | null;
  corrections: { note: string; noteAr?: string | null; correctedAt: string }[];
  translations: { locale: Locale; slug: string }[];
  related: ArticleSummary[];
}

export interface CompanyLink {
  platform: string;
  url: string;
  label?: string | null;
  isVerified: boolean;
}

export interface CompanyUpdate {
  id?: string;
  title: string;
  titleAr?: string | null;
  bodyHtml?: string | null;
  kind: string;
  linkUrl?: string | null;
  occurredOn: string;
}

export interface CompanyAchievement {
  title: string;
  titleAr?: string | null;
  description?: string | null;
  achievedOn?: string | null;
  evidenceUrl?: string | null;
  isVerified: boolean;
}

export interface Company {
  id?: string;
  slug: string;
  name: string;
  nameAr?: string | null;
  kind: 'holding' | 'subsidiary' | 'product' | 'project' | 'partner';
  status: 'active' | 'in_development' | 'demo' | 'retired';
  parentSlug?: string | null;
  tagline?: string | null;
  taglineAr?: string | null;
  overviewHtml?: string | null;
  overviewHtmlAr?: string | null;
  industry?: string | null;
  specialization?: string | null;
  headquarters?: string | null;
  foundedYear?: number | null;
  websiteUrl?: string | null;
  logo?: MediaAsset | null;
  cover?: MediaAsset | null;
  isAffiliated: boolean;
  isFeatured: boolean;
  sortOrder: number;
  links: CompanyLink[];
  updates: CompanyUpdate[];
  achievements: CompanyAchievement[];
  gallery: MediaAsset[];
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export type ReviewKind =
  | 'customer_review'
  | 'testimonial'
  | 'success_story'
  | 'letter_of_appreciation'
  | 'partner_recommendation'
  | 'product_feedback'
  | 'customer_interview'
  | 'letter_to_editor'
  | 'media_coverage';

export interface Review {
  id: string;
  kind: ReviewKind;
  locale: Locale;
  companySlug?: string | null;
  companyName?: string | null;
  articleSlug?: string | null;
  headline?: string | null;
  body: string;
  rating?: number | null;
  authorName: string;
  authorTitle?: string | null;
  authorOrganization?: string | null;
  authorPhotoUrl?: string | null;
  externalUrl?: string | null;
  externalOutlet?: string | null;
  isVerified: boolean;
  publishedAt: string;
  isFeatured: boolean;
}

export interface StaticPage {
  slug: string;
  locale: Locale;
  title: string;
  subtitle?: string | null;
  bodyHtml: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  showInFooter: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface SocialAccount {
  platform: string;
  handle?: string | null;
  url: string;
  label?: string | null;
  showInHeader: boolean;
  showInFooter: boolean;
}

export interface SocialPost {
  id: string;
  platform: string;
  url: string;
  title?: string | null;
  embedHtml?: string | null;
  thumbnailUrl?: string | null;
  companySlug?: string | null;
  postedAt?: string | null;
  isFeatured: boolean;
}

export interface MenuItem {
  label: string;
  labelAr?: string;
  href: string;
  children?: MenuItem[];
}

export interface SiteSettings {
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  edition: string; // e.g. "Doha edition"
  ownerName: string; // publishing entity for disclosure
  ownerNameAr: string;
  contactEmail: string;
  editorialEmail: string;
  partnershipsEmail: string;
  address?: string;
  phone?: string;
  logoUrl?: string;
  defaultOgImage?: string;
  ownedDisclosure: string;
  ownedDisclosureAr: string;
  gaMeasurementId?: string;
  newsletterName: string;
  newsletterNameAr: string;
  newsletterCadence: string;
  foundedYear: number;
}

export type PlacementSlot =
  | 'hero_lead'
  | 'hero_secondary'
  | 'editors_pick'
  | 'featured_company'
  | 'featured_interview'
  | 'featured_customer_story'
  | 'featured_video'
  | 'sidebar';

export interface HomeData {
  lead: ArticleSummary | null;
  secondary: ArticleSummary[];
  latest: ArticleSummary[];
  editorsPicks: ArticleSummary[];
  trending: ArticleSummary[];
  sections: { category: Category; articles: ArticleSummary[] }[];
  interviews: ArticleSummary[];
  opinions: ArticleSummary[];
  customerStories: ArticleSummary[];
  companies: Company[];
  reviews: Review[];
  socialPosts: SocialPost[];
}

export interface ListOptions {
  locale: Locale;
  page?: number;
  pageSize?: number;
  category?: string;
  tag?: string;
  author?: string;
  company?: string;
  kind?: ArticleKind | ArticleKind[];
  exclude?: string[];
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}
