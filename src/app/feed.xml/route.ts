import { Feed } from 'feed';
import type { NextRequest } from 'next/server';
import { getRepository } from '@/lib/content/repository';
import { isLocale } from '@/i18n/routing';
import type { Locale } from '@/lib/content/types';
import { absoluteUrl, articlePath, SITE_URL } from '@/lib/utils';

export const revalidate = 600;

/** RSS 2.0 / Atom feed. `?lang=ar` and `?section=<category>` filter it; `?format=atom` switches format. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lang = searchParams.get('lang');
  const locale: Locale = lang && isLocale(lang) ? lang : 'en';
  const section = searchParams.get('section') ?? undefined;
  const format = searchParams.get('format') === 'atom' ? 'atom' : 'rss';
  const repo = await getRepository();
  const [settings, list] = await Promise.all([repo.getSettings(), repo.listArticles({ locale, category: section, pageSize: 30 })]);
  const name = locale === 'ar' ? settings.nameAr : settings.name;
  const feed = new Feed({
    title: section ? `${name} · ${section}` : name,
    description: locale === 'ar' ? settings.descriptionAr : settings.description,
    id: absoluteUrl(section ? `/${section}` : '/', locale),
    link: absoluteUrl(section ? `/${section}` : '/', locale),
    language: locale,
    image: settings.defaultOgImage ? `${SITE_URL}${settings.defaultOgImage}` : undefined,
    copyright: `© ${new Date().getFullYear()} ${settings.ownerName}`,
    updated: list.items[0] ? new Date(list.items[0].publishedAt) : new Date(),
    feedLinks: { rss: `${SITE_URL}/feed.xml?lang=${locale}`, atom: `${SITE_URL}/feed.xml?lang=${locale}&format=atom` },
  });
  for (const a of list.items) {
    const url = absoluteUrl(articlePath(a), a.locale);
    feed.addItem({
      title: a.title,
      id: url,
      link: url,
      description: a.excerpt ?? undefined,
      date: new Date(a.publishedAt),
      author: a.authors.map((x) => ({ name: x.name, link: absoluteUrl(`/authors/${x.slug}`, a.locale) })),
      category: a.category ? [{ name: a.category.name }] : undefined,
      image: a.cover?.url && !a.cover.url.endsWith('.svg') ? `${SITE_URL}${a.cover.url}` : undefined,
    });
  }
  const body = format === 'atom' ? feed.atom1() : feed.rss2();
  return new Response(body, {
    headers: { 'content-type': format === 'atom' ? 'application/atom+xml; charset=utf-8' : 'application/rss+xml; charset=utf-8', 'cache-control': 'public, max-age=600' },
  });
}
