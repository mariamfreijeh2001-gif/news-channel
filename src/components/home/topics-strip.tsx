import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';

/** The most-used topics across the stories on the page, as a chip strip. */
export function TopicsStrip({ articles, limit = 10 }: { articles: ArticleSummary[]; limit?: number }) {
  const t = useTranslations('home');
  const locale = useLocale() as Locale;
  const counts = new Map<string, { slug: string; name: string; n: number }>();
  for (const a of articles) {
    for (const tag of a.tags ?? []) {
      if (tag.slug === 'sample-content') continue;
      const cur = counts.get(tag.slug);
      if (cur) cur.n += 1;
      else counts.set(tag.slug, { slug: tag.slug, name: pick(locale, tag, 'name') || tag.name, n: 1 });
    }
  }
  const topics = Array.from(counts.values())
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name))
    .slice(0, limit);
  if (topics.length < 3) return null;
  return (
    <nav aria-label={t('topics')} className="mt-5 flex flex-wrap items-center gap-2 border-y border-rule py-3">
      <span className="me-1 font-sans text-kicker font-bold uppercase tracking-kicker text-live">{t('topics')}</span>
      {topics.map((tag) => (
        <Link key={tag.slug} href={`/tags/${tag.slug}`} className="bg-paper-deep px-2.5 py-1 font-sans text-meta font-semibold text-ink hover:bg-accent hover:text-paper">
          {tag.name}
        </Link>
      ))}
    </nav>
  );
}
