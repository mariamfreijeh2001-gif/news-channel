import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { formatDate, pick } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function Byline({
  article,
  showDate = true,
  showReading = false,
  className,
  size = 'meta',
}: {
  article: ArticleSummary;
  showDate?: boolean;
  showReading?: boolean;
  className?: string;
  size?: 'meta' | 'body';
}) {
  const t = useTranslations('site');
  const locale = useLocale() as Locale;
  const names = article.authors.map((a, i) => (
    <span key={a.slug}>
      {i > 0 ? (i === article.authors.length - 1 ? ` ${t('and')} ` : ', ') : ''}
      <Link href={`/authors/${a.slug}`} className="font-semibold text-ink hover:text-accent">
        {pick(locale, a, 'name') || a.name}
      </Link>
    </span>
  ));
  return (
    <p className={cn('font-sans text-muted', size === 'meta' ? 'text-meta' : 'text-sm', className)}>
      {article.authors.length ? (
        <>
          {t('by')} {names}
        </>
      ) : null}
      {showDate ? (
        <>
          {article.authors.length ? <span aria-hidden="true"> · </span> : null}
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale, 'short')}</time>
        </>
      ) : null}
      {showReading ? (
        <>
          <span aria-hidden="true"> · </span>
          {t('minRead', { minutes: article.readingMinutes })}
        </>
      ) : null}
    </p>
  );
}
