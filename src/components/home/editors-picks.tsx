import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { articlePath, relativeTime } from '@/lib/utils';
import { kickerFor } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';

/** Sidebar text list of editor's picks: kicker, headline, time. */
export function EditorsPicks({ articles, limit = 5 }: { articles: ArticleSummary[]; limit?: number }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  if (!articles.length) return null;
  return (
    <section aria-label={t('editorsPicks')}>
      <SectionHeading title={t('editorsPicks')} size="sm" />
      <ul className="divide-y divide-rule">
        {articles.slice(0, limit).map((a) => (
          <li key={a.id} className="py-2.5 first:pt-0">
            <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-kicker text-accent">{kickerFor(a, locale)}</p>
            <h3 className="mt-0.5 font-sans text-[0.9375rem] font-bold leading-snug tracking-tight text-ink">
              <Link href={articlePath(a)} className="headline-link">
                {a.title}
              </Link>
            </h3>
            <p className="mt-0.5 font-sans text-xs text-muted">
              <time dateTime={a.publishedAt}>{relativeTime(a.publishedAt, locale)}</time>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
