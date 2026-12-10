import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { cn, formatDate, pick, relativeTime } from '@/lib/utils';

/**
 * Author + timestamp line under a headline. Newsroom default is the relative
 * time ("3 hours ago"); pass `relative={false}` for the full date on article pages.
 */
export function Byline({
  article,
  showAuthor = true,
  showDate = true,
  showReading = false,
  showDisclosure = false,
  relative = true,
  className,
  size = 'meta',
  tone = 'muted',
}: {
  article: ArticleSummary;
  showAuthor?: boolean;
  showDate?: boolean;
  showReading?: boolean;
  /** Appends a subtle "Disclosed" marker when the story is about an owned company. */
  showDisclosure?: boolean;
  relative?: boolean;
  className?: string;
  size?: 'meta' | 'body' | 'xs';
  tone?: 'muted' | 'paper';
}) {
  const t = useTranslations('site');
  const locale = useLocale() as Locale;
  const onDark = tone === 'paper';
  const names = article.authors.map((a, i) => (
    <span key={a.slug}>
      {i > 0 ? (i === article.authors.length - 1 ? ` ${t('and')} ` : ', ') : ''}
      <Link href={`/authors/${a.slug}`} className={cn('font-semibold', onDark ? 'text-white hover:underline' : 'text-ink hover:text-accent')}>
        {pick(locale, a, 'name') || a.name}
      </Link>
    </span>
  ));
  const parts: React.ReactNode[] = [];
  if (showAuthor && article.authors.length) {
    parts.push(
      <span key="authors">
        {t('by')} {names}
      </span>,
    );
  }
  if (showDate) {
    parts.push(
      <time key="date" dateTime={article.publishedAt} title={formatDate(article.publishedAt, locale, 'time')}>
        {relative ? relativeTime(article.publishedAt, locale) : formatDate(article.publishedAt, locale, 'short')}
      </time>,
    );
  }
  if (showReading) parts.push(<span key="reading">{t('minRead', { minutes: article.readingMinutes })}</span>);
  if (showDisclosure && article.disclosure === 'owned') {
    parts.push(
      <span key="disclosure" className={onDark ? 'text-white/70' : 'text-muted/80'}>
        {locale === 'ar' ? 'إفصاح' : 'Disclosed'}
      </span>,
    );
  }
  if (!parts.length) return null;
  return (
    <p
      className={cn(
        'font-sans',
        onDark ? 'text-white/80' : 'text-muted',
        size === 'meta' ? 'text-meta' : size === 'xs' ? 'text-xs leading-snug' : 'text-sm',
        className,
      )}
    >
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 ? <span aria-hidden="true"> · </span> : null}
          {p}
        </span>
      ))}
    </p>
  );
}
