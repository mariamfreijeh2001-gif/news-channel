import { useTranslations } from 'next-intl';
import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';

/**
 * Front-page hero: one large overlay lead (2/3) with two stacked overlay
 * thumbnails on the end side, then a "Top stories" strip of small thumb cards
 * under a rule. Everything stacks on mobile.
 */
export function HeroGrid({ lead, secondary, strip }: { lead: ArticleSummary | null; secondary: ArticleSummary[]; strip: ArticleSummary[] }) {
  const t = useTranslations('home');
  if (!lead && !secondary.length) return null;
  const [sideA, sideB] = secondary;
  return (
    <section aria-label={t('leadStories')} className="pt-4 md:pt-5">
      <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
        {lead ? (
          <div className="lg:col-span-8">
            <ArticleCard article={lead} variant="overlay" size="lg" priority className="h-full" />
          </div>
        ) : null}
        {sideA || sideB ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4">
            {sideA ? <ArticleCard article={sideA} variant="overlay" size="sm" priority className="lg:aspect-auto lg:h-full" /> : null}
            {sideB ? <ArticleCard article={sideB} variant="overlay" size="sm" priority className="lg:aspect-auto lg:h-full" /> : null}
          </div>
        ) : null}
      </div>
      {strip.length ? (
        <div className="mt-4 border-y border-rule">
          <h2 className="sr-only">{t('topStories')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {strip.slice(0, 4).map((a, i) => (
              <ArticleCard
                key={a.id}
                article={a}
                variant="thumb"
                className={[
                  'px-0 py-3 sm:px-3',
                  'border-rule',
                  i > 0 ? 'border-t sm:border-t-0' : '',
                  i % 2 === 1 ? 'sm:border-s' : '',
                  i >= 2 ? 'sm:border-t lg:border-t-0' : '',
                  i > 0 ? 'lg:border-s' : '',
                  i === 0 ? 'sm:ps-0' : '',
                  i === 3 ? 'lg:pe-0' : '',
                ].join(' ')}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
