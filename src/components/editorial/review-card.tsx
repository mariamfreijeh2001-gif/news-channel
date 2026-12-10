import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { articlePath, cn, formatDate, pick } from '@/lib/utils';
import { CoverImage } from '@/components/ui/cover-image';
import { ScoreBadge } from './review-score';

/**
 * Card for an editorial product review: 16:9 image with the score badge in
 * the corner, section chip, bold headline and the one-line verdict.
 */
export function ReviewCard({ article, priority, className }: { article: ArticleSummary; priority?: boolean; className?: string }) {
  const locale = useLocale() as Locale;
  const href = articlePath(article);
  const category = article.category ? pick(locale, article.category, 'name') || article.category.name : null;
  return (
    <article className={cn('group flex flex-col', className)}>
      <Link href={href} className="relative block" aria-hidden="true" tabIndex={-1}>
        <CoverImage media={article.cover} alt="" aspect="16/9" priority={priority} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" placeholder />
        <ScoreBadge score={article.reviewScore} size="md" className="absolute bottom-3 start-3 shadow-lg" />
      </Link>
      <div className="mt-3 flex flex-col gap-1.5">
        {category ? <span className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">{category}</span> : null}
        <h3 className="font-sans text-card font-bold leading-tight tracking-tight">
          <Link href={href} className="headline-link">
            {article.title}
          </Link>
        </h3>
        {article.reviewVerdict ? <p className="font-serif text-base text-ink-soft">{article.reviewVerdict}</p> : null}
        <p className="font-sans text-meta text-muted">
          {article.authors.map((a) => pick(locale, a, 'name') || a.name).join(', ')}
          {article.authors.length ? <span aria-hidden="true"> · </span> : null}
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale, 'short')}</time>
        </p>
      </div>
    </article>
  );
}
