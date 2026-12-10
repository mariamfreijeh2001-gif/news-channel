import { useTranslations } from 'next-intl';
import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';

/** Long reads: features, analysis and explainers, three across. */
export function InDepth({ articles }: { articles: ArticleSummary[] }) {
  const t = useTranslations('home');
  const items = articles.slice(0, 3);
  if (items.length < 2) return null;
  return (
    <section className="mt-10" aria-label={t('inDepth')}>
      <SectionHeading title={t('inDepth')} tone="ink" />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((a) => (
          <ArticleCard key={a.id} article={a} variant="standard" showExcerpt />
        ))}
      </div>
    </section>
  );
}
