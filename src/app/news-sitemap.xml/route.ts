import { getRepository } from '@/lib/content/repository';
import { absoluteUrl, articlePath } from '@/lib/utils';

export const revalidate = 600;

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Google News sitemap: only articles published in the last 48 hours, max 1,000,
 * per https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
 */
export async function GET() {
  const repo = await getRepository();
  const [articles, settings] = await Promise.all([repo.listAllPublished(), repo.getSettings()]);
  const cutoff = Date.now() - 48 * 3600 * 1000;
  const now = Date.now();
  const recent = articles.filter((a) => {
    const t = new Date(a.publishedAt).getTime();
    return t >= cutoff && t <= now && a.disclosure !== 'sponsored';
  }).slice(0, 1000);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${recent
  .map(
    (a) => `  <url>
    <loc>${escape(absoluteUrl(articlePath(a), a.locale))}</loc>
    <news:news>
      <news:publication>
        <news:name>${escape(a.locale === 'ar' ? settings.nameAr : settings.name)}</news:name>
        <news:language>${a.locale}</news:language>
      </news:publication>
      <news:publication_date>${a.publishedAt}</news:publication_date>
      <news:title>${escape(a.title)}</news:title>
    </news:news>
  </url>`,
  )
  .join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=600' } });
}
