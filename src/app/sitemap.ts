import type { MetadataRoute } from 'next';
import { getRepository } from '@/lib/content/repository';
import { routing } from '@/i18n/routing';
import { absoluteUrl, articlePath } from '@/lib/utils';
import type { Locale } from '@/lib/content/types';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repo = await getRepository();
  const [articles, categories, companies, authors, tags, pagesEn] = await Promise.all([
    repo.listAllPublished(),
    repo.listCategories(),
    repo.listCompanies(),
    repo.listAuthors(),
    repo.listTags(),
    repo.listPages('en'),
  ]);
  const statics = ['/', '/latest', '/companies', '/reviews', '/authors', '/newsletter', '/contact', '/submit', '/feeds'];
  const entries: MetadataRoute.Sitemap = [];
  const push = (path: string, lastModified?: string, priority = 0.5, changeFrequency: 'hourly' | 'daily' | 'weekly' | 'monthly' = 'weekly') => {
    entries.push({
      url: absoluteUrl(path, 'en'),
      lastModified: lastModified ? new Date(lastModified) : undefined,
      changeFrequency,
      priority,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(path, l as Locale)])) },
    });
  };
  statics.forEach((p) => push(p, undefined, p === '/' ? 1 : 0.6, p === '/' ? 'hourly' : 'daily'));
  categories.forEach((c) => push(`/${c.slug}`, undefined, 0.8, 'daily'));
  companies.forEach((c) => push(`/companies/${c.slug}`, undefined, 0.6, 'monthly'));
  authors.forEach((a) => push(`/authors/${a.slug}`, undefined, 0.4, 'monthly'));
  tags.forEach((t) => push(`/tags/${t.slug}`, undefined, 0.3, 'weekly'));
  pagesEn.forEach((p) => push(`/about/${p.slug}`, p.updatedAt, 0.4, 'monthly'));
  for (const a of articles) {
    // Each translation is its own URL; the English entry carries hreflang alternates.
    entries.push({
      url: absoluteUrl(articlePath(a), a.locale),
      lastModified: new Date(a.updatedAt ?? a.publishedAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }
  return entries;
}
