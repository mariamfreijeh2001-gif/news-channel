import { useTranslations } from 'next-intl';
import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';

/** "Latest news" river: horizontal cards with a 160px thumbnail on the start side. */
export function LatestRail({ articles, limit = 8 }: { articles: ArticleSummary[]; limit?: number }) {
  const t = useTranslations('home');
  if (!articles.length) return null;
  return (
    <section aria-labelledby="latest-heading">
      <SectionHeading title={t('latestNews')} href="/latest" action={t('viewAll')} tone="live" />
      <div className="divide-y divide-rule">
        {articles.slice(0, limit).map((a) => (
          <ArticleCard key={a.id} article={a} variant="horizontal" />
        ))}
      </div>
    </section>
  );
}
