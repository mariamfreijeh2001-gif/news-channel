import { useTranslations } from 'next-intl';
import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';

/** Sidebar "Most read" ranking, 1–5 with small thumbnails. */
export function MostRead({ articles, limit = 5 }: { articles: ArticleSummary[]; limit?: number }) {
  const t = useTranslations('home');
  if (!articles.length) return null;
  return (
    <section aria-label={t('mostRead')}>
      <SectionHeading title={t('mostRead')} size="sm" tone="ink" />
      <ol className="divide-y divide-rule">
        {articles.slice(0, limit).map((a, i) => (
          <li key={a.id}>
            <ArticleCard article={a} variant="numbered" index={i} />
          </li>
        ))}
      </ol>
      <p className="mt-2 font-sans text-xs text-muted">{t('trendingNote')}</p>
    </section>
  );
}
