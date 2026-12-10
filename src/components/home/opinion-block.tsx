import { useTranslations } from 'next-intl';
import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';

/** Interviews (image cards) beside Opinion (author-forward cards). */
export function OpinionBlock({ interviews, opinions }: { interviews: ArticleSummary[]; opinions: ArticleSummary[] }) {
  const t = useTranslations('home');
  if (!interviews.length && !opinions.length) return null;
  const both = interviews.length > 0 && opinions.length > 0;
  return (
    <section className="mt-8 grid gap-6 md:grid-cols-12 md:gap-8">
      {interviews.length ? (
        <div className={both ? 'md:col-span-7' : 'md:col-span-12'}>
          <SectionHeading title={t('interviews')} href="/interviews" action={t('viewAll')} />
          <div className={both ? 'grid gap-5 sm:grid-cols-2' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-4'}>
            {interviews.slice(0, both ? 2 : 4).map((a) => (
              <ArticleCard key={a.id} article={a} variant="standard" size="sm" hideCategory showExcerpt />
            ))}
          </div>
        </div>
      ) : null}
      {opinions.length ? (
        <div className={both ? 'md:col-span-5 md:border-s md:border-rule md:ps-6' : 'md:col-span-12'}>
          <SectionHeading title={t('opinion')} href="/opinion" action={t('viewAll')} tone="ink" />
          <div className={both ? 'divide-y divide-rule' : 'grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4'}>
            {opinions.slice(0, both ? 3 : 4).map((a) => (
              <ArticleCard key={a.id} article={a} variant="portrait" className="first:pt-0" />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
