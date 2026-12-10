import { useLocale, useTranslations } from 'next-intl';
import type { ArticleSummary, Category, Locale } from '@/lib/content/types';
import { cn, pick } from '@/lib/utils';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';

/**
 * One category block: title bar, a large card and three horizontal thumbs.
 * `flip` moves the large card to the end side so consecutive blocks alternate.
 */
export function SectionBlock({ category, articles, flip, className }: { category: Category; articles: ArticleSummary[]; flip?: boolean; className?: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const [first, ...rest] = articles;
  if (!first) return null;
  const name = pick(locale, category, 'name') || category.name;
  return (
    <section className={cn('mt-8', className)} aria-label={name}>
      <SectionHeading title={name} href={`/${category.slug}`} action={t('viewAll')} />
      {rest.length < 2 ? (
        <div className="grid gap-5 sm:grid-cols-2 md:gap-6">
          {articles.slice(0, 2).map((a) => (
            <ArticleCard key={a.id} article={a} variant="standard" size="sm" hideCategory showExcerpt />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          <div className={cn('md:col-span-7', flip && 'md:order-2')}>
            <ArticleCard article={first} variant="standard" size="lg" hideCategory />
          </div>
          <div className={cn('divide-y divide-rule md:col-span-5', flip && 'md:order-1')}>
            {rest.slice(0, 3).map((a) => (
              <ArticleCard key={a.id} article={a} variant="thumb" hideCategory className="first:pt-0" />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
