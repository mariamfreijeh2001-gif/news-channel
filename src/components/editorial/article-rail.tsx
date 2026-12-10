import { useTranslations } from 'next-intl';
import type { ArticleSummary, SiteSettings } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';
import { MostRead } from '@/components/home/most-read';
import { NewsletterBox } from '@/components/home/newsletter-box';

/**
 * Right rail of the story page: "Most read" ranking, the newest stories in
 * the same section and the newsletter box. Sticky at lg and up; on phones it
 * simply follows the story column.
 */
export function ArticleRail({
  mostRead,
  latest,
  section,
  settings,
  className,
}: {
  mostRead: ArticleSummary[];
  latest: ArticleSummary[];
  section?: { slug: string; name: string } | null;
  settings: SiteSettings;
  className?: string;
}) {
  const t = useTranslations('article');
  const th = useTranslations('home');
  return (
    <aside aria-label={t('railLabel')} className={className}>
      <div className="space-y-10">
        <MostRead articles={mostRead} limit={5} />
        {section && latest.length ? (
          <section aria-label={t('latestInSection', { section: section.name })}>
            <SectionHeading title={t('latestInSection', { section: section.name })} href={`/${section.slug}`} action={th('viewAll')} size="sm" />
            <div className="divide-y divide-rule">
              {latest.slice(0, 5).map((a) => (
                <ArticleCard key={a.id} article={a} variant="compact" hideCategory />
              ))}
            </div>
          </section>
        ) : null}
        <NewsletterBox settings={settings} source="article" />
      </div>
    </aside>
  );
}
