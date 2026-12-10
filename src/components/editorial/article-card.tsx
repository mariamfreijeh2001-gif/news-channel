import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { articlePath, cn, formatScore, initial, pick, relativeTime } from '@/lib/utils';
import { CoverImage } from '@/components/ui/cover-image';
import { Kicker } from './kicker';
import { Byline } from './byline';

type Variant = 'lead' | 'standard' | 'horizontal' | 'compact' | 'text' | 'numbered' | 'portrait' | 'overlay' | 'thumb';

export function kickerFor(a: ArticleSummary, locale: Locale): string {
  if (a.kicker) return a.kicker;
  const category = a.category ? pick(locale, a.category, 'name') || a.category.name : '';
  return category;
}

/**
 * The chip row above a headline: category, BREAKING, "Review · 8.5" and the
 * grey "Sample" marker for demonstration content. `onDark` inverts the palette
 * for overlay cards.
 */
export function ArticleChips({
  article,
  hideCategory,
  onDark,
  className,
}: {
  article: ArticleSummary;
  hideCategory?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const kicker = kickerFor(article, locale);
  const score = article.kind === 'review' ? formatScore(article.reviewScore) : null;
  const items: React.ReactNode[] = [];
  if (article.isBreaking) {
    items.push(
      <Kicker key="breaking" variant="chip" tone="live">
        {t('breaking')}
      </Kicker>,
    );
  }
  if (!hideCategory && kicker) {
    items.push(
      <Kicker key="kicker" variant="chip" tone={onDark ? 'paper' : 'accent'}>
        {kicker}
      </Kicker>,
    );
  }
  if (score) {
    items.push(
      <Kicker key="review" variant="chip" tone={onDark ? 'paper' : 'ink'}>
        {t('reviewLabel')} · {score}
      </Kicker>,
    );
  }
  if (article.isSample) {
    items.push(
      <Kicker key="sample" variant="chip" tone="muted" className={onDark ? 'bg-white/20 text-white' : undefined}>
        {t('sampleLabel')}
      </Kicker>,
    );
  }
  if (!items.length) return null;
  return <div className={cn('flex flex-wrap items-center gap-1.5', className)}>{items}</div>;
}

const HEADLINE = 'font-sans font-bold tracking-tight leading-tight text-ink';

export function ArticleCard({
  article,
  variant = 'standard',
  index,
  priority,
  className,
  hideCategory,
  size = 'lg',
  showExcerpt,
}: {
  article: ArticleSummary;
  variant?: Variant;
  index?: number;
  priority?: boolean;
  className?: string;
  hideCategory?: boolean;
  /** Overlay / standard cards: `lg` is the hero size, `sm` the thumbnail size. */
  size?: 'lg' | 'sm';
  /** Force the excerpt on or off; each variant has a sensible default. */
  showExcerpt?: boolean;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const href = articlePath(article);
  const title = article.title;
  const excerpt = article.excerpt || article.subtitle || null;

  if (variant === 'overlay') {
    const lg = size === 'lg';
    const authors = article.authors.map((a) => pick(locale, a, 'name') || a.name).join(', ');
    const score = article.kind === 'review' ? formatScore(article.reviewScore) : null;
    return (
      <article className={cn('relative isolate overflow-hidden bg-ink text-white', lg ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[16/9]', className)}>
        <CoverImage media={article.cover} fill overlay priority={priority} sizes={lg ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'} />
        <Link href={href} className="group absolute inset-0 flex flex-col justify-end" aria-label={title}>
          <div className={cn('flex flex-col items-start', lg ? 'gap-2.5 p-4 sm:p-6 lg:p-7' : 'gap-1.5 p-3 sm:p-4')}>
            <div className="flex flex-wrap items-center gap-1.5">
              {article.isBreaking ? (
                <Kicker variant="chip" tone="live">
                  {t('breaking')}
                </Kicker>
              ) : null}
              {!hideCategory ? (
                <Kicker variant="chip" tone="accent">
                  {kickerFor(article, locale)}
                </Kicker>
              ) : null}
              {score ? (
                <Kicker variant="chip" tone="paper">
                  {t('reviewLabel')} · {score}
                </Kicker>
              ) : null}
              {article.isSample ? (
                <Kicker variant="chip" tone="muted" className="bg-white/25 text-white">
                  {t('sampleLabel')}
                </Kicker>
              ) : null}
            </div>
            <h3
              className={cn(
                'font-sans font-extrabold tracking-tight text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4',
                lg ? 'max-w-3xl text-2xl leading-[1.08] sm:text-3xl lg:text-[2.25rem]' : 'line-clamp-3 text-base leading-snug sm:text-lg',
              )}
            >
              {title}
            </h3>
            {lg && excerpt ? <p className="hidden max-w-2xl font-serif text-base leading-snug text-white/85 md:line-clamp-2">{excerpt}</p> : null}
            <p className="font-sans text-xs text-white/80">
              <time dateTime={article.publishedAt}>{relativeTime(article.publishedAt, locale)}</time>
              {authors ? (
                <>
                  <span aria-hidden="true"> · </span>
                  {authors}
                </>
              ) : null}
              {article.disclosure === 'owned' ? (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="text-white/65">{locale === 'ar' ? 'إفصاح' : 'Disclosed'}</span>
                </>
              ) : null}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'lead') {
    return (
      <article className={cn('grid gap-4 md:grid-cols-12 md:gap-6', className)}>
        <Link href={href} className="md:col-span-7 lg:col-span-8" aria-label={title}>
          <CoverImage media={article.cover} priority={priority} placeholder sizes="(min-width: 1024px) 66vw, 100vw" />
        </Link>
        <div className="flex flex-col justify-center md:col-span-5 lg:col-span-4">
          <ArticleChips article={article} hideCategory={hideCategory} />
          <h2 className={cn(HEADLINE, 'mt-2.5 text-2xl font-extrabold md:text-3xl lg:text-[2.125rem]')}>
            <Link href={href} className="headline-link">
              {title}
            </Link>
          </h2>
          {excerpt ? <p className="mt-3 line-clamp-3 font-serif text-dek text-ink-soft">{excerpt}</p> : null}
          <Byline article={article} showDisclosure className="mt-3" />
        </div>
      </article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article className={cn('flex gap-3 py-3 sm:gap-4', className)}>
        <Link href={href} aria-label={title} className="w-28 shrink-0 sm:w-40">
          <CoverImage media={article.cover} placeholder sizes="160px" />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <ArticleChips article={article} hideCategory={hideCategory} />
          <h3 className={cn(HEADLINE, 'mt-1.5 text-base sm:text-lg')}>
            <Link href={href} className="headline-link">
              {title}
            </Link>
          </h3>
          {(showExcerpt ?? true) && excerpt ? <p className="mt-1 hidden font-serif text-[0.9375rem] leading-snug text-ink-soft lg:line-clamp-1">{excerpt}</p> : null}
          <Byline article={article} showDisclosure className="mt-auto pt-1.5" />
        </div>
      </article>
    );
  }

  if (variant === 'thumb') {
    return (
      <article className={cn('flex gap-3 py-2.5', className)}>
        <Link href={href} aria-label={title} className="w-24 shrink-0 sm:w-[7.5rem]">
          <CoverImage media={article.cover} placeholder sizes="120px" />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col">
          {!hideCategory ? (
            <Kicker tone="accent" className="text-[0.6875rem]">
              {kickerFor(article, locale)}
            </Kicker>
          ) : null}
          <h3 className={cn(HEADLINE, 'mt-0.5 line-clamp-3 text-sm leading-snug')}>
            <Link href={href} className="headline-link">
              {title}
            </Link>
          </h3>
          <Byline article={article} showAuthor={false} size="xs" className="mt-auto pt-1" />
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className={cn('py-2.5', className)}>
        <div className="flex items-center gap-2">
          {!hideCategory ? (
            <Kicker tone="accent" className="text-[0.6875rem]">
              {kickerFor(article, locale)}
            </Kicker>
          ) : null}
          <Byline article={article} showAuthor={false} size="xs" />
        </div>
        <h3 className={cn(HEADLINE, 'mt-1 text-[0.9375rem] leading-snug')}>
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
      </article>
    );
  }

  if (variant === 'text') {
    return (
      <article className={cn('py-3', className)}>
        <ArticleChips article={article} hideCategory={hideCategory} />
        <h3 className={cn(HEADLINE, 'mt-1.5 text-lg')}>
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
        {(showExcerpt ?? true) && excerpt ? <p className="mt-1.5 line-clamp-2 font-serif text-[0.9375rem] leading-snug text-ink-soft">{excerpt}</p> : null}
        <Byline article={article} showDisclosure className="mt-2" />
      </article>
    );
  }

  if (variant === 'numbered') {
    return (
      <article className={cn('flex items-start gap-3 py-3', className)}>
        <span className="w-6 shrink-0 font-sans text-2xl font-extrabold leading-none tracking-tight text-accent tabular-nums" aria-hidden="true">
          {(index ?? 0) + 1}
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className={cn(HEADLINE, 'line-clamp-3 text-[0.9375rem] leading-snug')}>
            <Link href={href} className="headline-link">
              {title}
            </Link>
          </h3>
          <Byline article={article} showAuthor={false} size="xs" className="mt-1" />
        </div>
        {article.cover ? (
          <Link href={href} aria-label={title} className="w-20 shrink-0">
            <CoverImage media={article.cover} aspect="4/3" sizes="80px" />
          </Link>
        ) : null}
      </article>
    );
  }

  if (variant === 'portrait') {
    // Opinion / interview: author-forward presentation.
    const author = article.authors[0];
    const name = author ? pick(locale, author, 'name') || author.name : '';
    return (
      <article className={cn('py-3', className)}>
        <div className="flex items-center gap-3">
          {author?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={author.avatarUrl} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
          ) : (
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent font-sans text-base font-bold text-white" aria-hidden="true">
              {initial(name)}
            </span>
          )}
          <div className="min-w-0 font-sans text-meta leading-snug">
            <div className="truncate font-bold text-ink">{name}</div>
            <div className="truncate text-muted">{author ? pick(locale, author, 'title') || author.title : ''}</div>
          </div>
        </div>
        <h3 className="mt-2.5 font-serif text-xl font-semibold italic leading-tight text-ink">
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
        <Byline article={article} showAuthor={false} size="xs" className="mt-1.5" />
      </article>
    );
  }

  // standard: the small size collapses to a thumb-beside-text row on phones so
  // grids stay dense instead of stacking full-width images.
  const lg = size === 'lg';
  return (
    <article className={cn('flex', lg ? 'flex-col' : 'gap-3 max-sm:items-start sm:flex-col', className)}>
      <Link href={href} aria-label={title} className={lg ? undefined : 'w-28 shrink-0 sm:w-auto'}>
        <CoverImage media={article.cover} priority={priority} placeholder sizes={lg ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 112px'} />
      </Link>
      <div className={cn('flex min-w-0 flex-1 flex-col', lg ? 'mt-2.5' : 'sm:mt-2.5')}>
        <ArticleChips article={article} hideCategory={hideCategory} />
        <h3 className={cn(HEADLINE, 'mt-1.5', lg ? 'text-xl md:text-2xl' : 'text-base md:text-[1.0625rem]')}>
          <Link href={href} className="headline-link">
            {title}
          </Link>
        </h3>
        {(showExcerpt ?? lg) && excerpt ? (
          <p className={cn('mt-1.5 font-serif text-ink-soft', lg ? 'line-clamp-3 text-base leading-snug' : 'line-clamp-2 text-[0.9375rem] leading-snug max-sm:hidden')}>{excerpt}</p>
        ) : null}
        <Byline article={article} showDisclosure className="mt-auto pt-2" />
      </div>
    </article>
  );
}
