import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { articlePath, cn, pick } from '@/lib/utils';
import { CoverImage } from '@/components/ui/cover-image';
import { Kicker } from './kicker';
import { Byline } from './byline';

type Variant = 'lead' | 'standard' | 'horizontal' | 'compact' | 'text' | 'numbered' | 'portrait';

export function kickerFor(a: ArticleSummary, locale: Locale): string {
  if (a.kicker) return a.kicker;
  const category = a.category ? pick(locale, a.category, 'name') || a.category.name : '';
  return category;
}

export function ArticleCard({
  article,
  variant = 'standard',
  index,
  priority,
  className,
  hideCategory,
}: {
  article: ArticleSummary;
  variant?: Variant;
  index?: number;
  priority?: boolean;
  className?: string;
  hideCategory?: boolean;
}) {
  const locale = useLocale() as Locale;
  const href = articlePath(article);
  const kicker = kickerFor(article, locale);
  const owned = article.disclosure === 'owned';
  const title = article.title;
  const subtitle = article.subtitle;

  if (variant === 'lead') {
    return (
      <article className={cn('grid gap-5 md:grid-cols-12 md:gap-8', className)}>
        <Link href={href} className="md:col-span-7 lg:col-span-8" aria-label={title}>
          <CoverImage media={article.cover} priority={priority} sizes="(min-width: 1024px) 60vw, 100vw" />
        </Link>
        <div className="flex flex-col justify-center md:col-span-5 lg:col-span-4">
          <Kicker>{kicker}{owned ? <span className="text-muted"> · {locale === 'ar' ? 'إفصاح' : 'Disclosed'}</span> : null}</Kicker>
          <h2 className="mt-3 font-serif text-lead font-medium leading-tight md:text-headline">
            <Link href={href} className="headline-link">
              {title}
            </Link>
          </h2>
          {subtitle ? <p className="mt-4 font-serif text-dek text-ink-soft">{subtitle}</p> : null}
          <Byline article={article} showReading className="mt-5" />
        </div>
      </article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article className={cn('grid grid-cols-3 gap-4 py-4', className)}>
        <div className="col-span-2 flex flex-col">
          {!hideCategory ? <Kicker>{kicker}</Kicker> : null}
          <h3 className="mt-1.5 font-serif text-lg font-medium leading-snug">
            <Link href={href} className="headline-link">
              {title}
            </Link>
          </h3>
          <Byline article={article} className="mt-2" />
        </div>
        <Link href={href} aria-label={title} className="col-span-1">
          <CoverImage media={article.cover} sizes="(min-width: 1024px) 15vw, 33vw" aspect="3/2" />
        </Link>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className={cn('py-3', className)}>
        {!hideCategory ? <Kicker tone="muted">{kicker}</Kicker> : null}
        <h3 className="mt-1 font-serif text-base font-medium leading-snug">
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
        <Byline article={article} className="mt-1.5" />
      </article>
    );
  }

  if (variant === 'text') {
    return (
      <article className={cn('py-4', className)}>
        <Kicker>{kicker}</Kicker>
        <h3 className="mt-2 font-serif text-card font-medium leading-tight">
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
        {article.excerpt ? <p className="mt-2 font-serif text-base text-ink-soft">{article.excerpt}</p> : null}
        <Byline article={article} showReading className="mt-3" />
      </article>
    );
  }

  if (variant === 'numbered') {
    return (
      <article className={cn('flex gap-4 py-3', className)}>
        <span className="font-serif text-3xl font-medium leading-none text-rule-strong tabular-nums" aria-hidden="true">
          {String((index ?? 0) + 1).padStart(2, '0')}
        </span>
        <div>
          <h3 className="font-serif text-base font-medium leading-snug">
            <Link href={href} className="headline-link">
              {title}
            </Link>
          </h3>
          <Byline article={article} showDate={false} showReading className="mt-1" />
        </div>
      </article>
    );
  }

  if (variant === 'portrait') {
    // Opinion / interview: author-forward presentation.
    const author = article.authors[0];
    return (
      <article className={cn('py-4', className)}>
        <div className="flex items-center gap-3">
          {author?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={author.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover grayscale" />
          ) : (
            <span className="grid h-10 w-10 place-items-center rounded-full bg-paper-deep font-sans text-xs font-semibold text-muted" aria-hidden="true">
              {author?.name?.slice(0, 1) ?? '·'}
            </span>
          )}
          <div className="font-sans text-meta">
            <div className="font-semibold text-ink">{author ? pick(locale, author, 'name') || author.name : ''}</div>
            <div className="text-muted">{author ? pick(locale, author, 'title') || author.title : ''}</div>
          </div>
        </div>
        <h3 className="mt-3 font-serif text-card font-medium italic leading-tight">
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
      </article>
    );
  }

  return (
    <article className={cn('flex flex-col', className)}>
      <Link href={href} aria-label={title}>
        <CoverImage media={article.cover} priority={priority} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      </Link>
      <div className="mt-3">
        {!hideCategory ? <Kicker>{kicker}</Kicker> : null}
        <h3 className="mt-1.5 font-serif text-card font-medium leading-tight">
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
        {subtitle ? <p className="mt-2 line-clamp-3 font-serif text-base text-ink-soft">{subtitle}</p> : null}
        <Byline article={article} className="mt-3" />
      </div>
    </article>
  );
}
