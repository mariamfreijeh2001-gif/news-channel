import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { articlePath, formatScore, relativeTime } from '@/lib/utils';
import { CoverImage } from '@/components/ui/cover-image';
import { SectionHeading } from '@/components/editorial/section-heading';

/** Circular score badge, 0–10 with one decimal. */
export function ScoreBadge({ score, size = 'md', className }: { score: number | null | undefined; size?: 'md' | 'sm'; className?: string }) {
  const label = formatScore(score);
  if (!label) return null;
  return (
    <span
      className={[
        'grid shrink-0 place-items-center rounded-full border-2 border-accent bg-white font-sans font-extrabold leading-none tracking-tight text-accent tabular-nums',
        size === 'md' ? 'h-12 w-12 text-base' : 'h-9 w-9 text-xs',
        className ?? '',
      ].join(' ')}
      aria-label={label}
    >
      {label}
    </span>
  );
}

/**
 * Sidebar strip of product reviews: thumbnail, circular score badge, headline
 * and one-line verdict. Renders nothing when there are no review articles.
 */
export function ReviewStrip({ reviews }: { reviews: ArticleSummary[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  if (!reviews.length) return null;
  return (
    <section aria-label={t('reviews')}>
      <SectionHeading title={t('reviews')} href="/reviews" action={t('viewAll')} size="sm" />
      <div className="divide-y divide-rule">
        {reviews.map((a) => {
          const href = articlePath(a);
          return (
            <article key={a.id} className="flex gap-3 py-3 first:pt-0">
              <Link href={href} aria-label={a.title} className="relative w-24 shrink-0 sm:w-28">
                <CoverImage media={a.cover} placeholder aspect="4/3" sizes="112px" />
              </Link>
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-3 font-sans text-sm font-bold leading-snug tracking-tight text-ink">
                    <Link href={href} className="headline-link">
                      {a.title}
                    </Link>
                  </h3>
                  {a.reviewVerdict ? <p className="mt-1 line-clamp-1 font-serif text-[0.8125rem] italic leading-snug text-ink-soft">{a.reviewVerdict}</p> : null}
                  <p className="mt-1 font-sans text-xs text-muted">
                    <time dateTime={a.publishedAt}>{relativeTime(a.publishedAt, locale)}</time>
                  </p>
                </div>
                <ScoreBadge score={a.reviewScore} size="sm" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
