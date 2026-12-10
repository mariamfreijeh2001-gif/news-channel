import { useTranslations } from 'next-intl';
import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';

/**
 * Full-bleed grey band with a four-column grid of standard cards. The negative
 * margins undo the site container padding so the band spans the viewport.
 */
export function MoreStories({ articles, limit = 8 }: { articles: ArticleSummary[]; limit?: number }) {
  const t = useTranslations('home');
  if (!articles.length) return null;
  return (
    <section aria-label={t('moreStories')} className="-mx-5 mt-10 bg-paper-deep px-5 py-8 md:-mx-8 md:px-8">
      <SectionHeading title={t('moreStories')} href="/latest" action={t('viewAll')} tone="ink" />
      <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {articles.slice(0, limit).map((a) => (
          <ArticleCard key={a.id} article={a} variant="standard" size="sm" />
        ))}
      </div>
    </section>
  );
}
