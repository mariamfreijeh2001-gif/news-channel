import { useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export type PaginationQuery = Record<string, string | undefined>;

/**
 * Which page numbers to show for a given position: always the first and last
 * page, the current page with one neighbour on each side, and an ellipsis
 * wherever more than one page is skipped. Exported for unit tests.
 */
export function pageRange(page: number, pageCount: number, siblings = 1): (number | 'gap')[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const wanted = new Set<number>([1, pageCount]);
  for (let p = page - siblings; p <= page + siblings; p += 1) if (p >= 1 && p <= pageCount) wanted.add(p);
  // Keep the control a constant width near the edges (1 2 3 4 … 20 / 1 … 17 18 19 20).
  if (page <= 2 + siblings) for (let p = 2; p <= 2 + 2 * siblings; p += 1) wanted.add(p);
  if (page >= pageCount - 1 - siblings) for (let p = pageCount - 1 - 2 * siblings; p < pageCount; p += 1) wanted.add(p);
  const sorted = Array.from(wanted).sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined) {
      if (p - prev === 2) out.push(prev + 1);
      else if (p - prev > 2) out.push('gap');
    }
    out.push(p);
  });
  return out;
}

/** Builds the href for a page, dropping `page` on the first page and any empty query values. */
export function pageHref(basePath: string, page: number, query: PaginationQuery = {}) {
  const q: Record<string, string> = {};
  for (const [k, v] of Object.entries(query)) if (v) q[k] = v;
  if (page > 1) q.page = String(page);
  return Object.keys(q).length ? { pathname: basePath, query: q } : basePath;
}

/**
 * Numbered pagination: Previous / 1 … 4 [5] 6 … 12 / Next. The current page is
 * bold with an accent underline, arrows flip in RTL, and the previous/next
 * links carry rel="prev"/"next" to match the <link> tags in the page metadata.
 */
export function Pagination({
  page,
  pageCount,
  basePath,
  query,
  className,
}: {
  page: number;
  pageCount: number;
  basePath: string;
  /** Extra query parameters to preserve on every page link (e.g. a search query). */
  query?: PaginationQuery;
  className?: string;
}) {
  const t = useTranslations('listing');
  if (pageCount <= 1) return null;
  const href = (p: number) => pageHref(basePath, p, query);
  const arrow = 'h-4 w-4 rtl:rotate-180';
  const edge = 'inline-flex h-9 items-center gap-1 px-2 font-sans text-sm font-semibold';
  return (
    <nav aria-label={t('pagination')} className={cn('mt-8 border-t border-rule pt-4 font-sans', className)}>
      <div className="flex items-center justify-between gap-2">
        {page > 1 ? (
          <Link href={href(page - 1)} rel="prev" className={cn(edge, 'text-ink hover:text-accent')}>
            <ChevronLeft className={arrow} aria-hidden="true" />
            {t('previous')}
          </Link>
        ) : (
          <span className={cn(edge, 'text-muted/50')} aria-disabled="true">
            <ChevronLeft className={arrow} aria-hidden="true" />
            {t('previous')}
          </span>
        )}

        <ol className="flex items-center gap-0.5 sm:gap-1">
          {pageRange(page, pageCount).map((p, i) =>
            p === 'gap' ? (
              <li key={`gap-${i}`} className="w-6 text-center text-sm text-muted" aria-hidden="true">
                …
              </li>
            ) : (
              <li key={p}>
                {p === page ? (
                  <span
                    aria-current="page"
                    className="inline-flex h-9 min-w-9 items-center justify-center border-b-2 border-accent px-1.5 text-sm font-extrabold text-ink tabular-nums"
                  >
                    {p}
                  </span>
                ) : (
                  <Link
                    href={href(p)}
                    aria-label={t('pageN', { page: p })}
                    rel={p === page - 1 ? 'prev' : p === page + 1 ? 'next' : undefined}
                    className="inline-flex h-9 min-w-9 items-center justify-center border-b-2 border-transparent px-1.5 text-sm font-medium text-muted tabular-nums hover:border-rule-strong hover:text-ink"
                  >
                    {p}
                  </Link>
                )}
              </li>
            ),
          )}
        </ol>

        {page < pageCount ? (
          <Link href={href(page + 1)} rel="next" className={cn(edge, 'text-ink hover:text-accent')}>
            {t('next')}
            <ChevronRight className={arrow} aria-hidden="true" />
          </Link>
        ) : (
          <span className={cn(edge, 'text-muted/50')} aria-disabled="true">
            {t('next')}
            <ChevronRight className={arrow} aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="mt-2 text-center text-xs text-muted">{t('pageOf', { page, total: pageCount })}</p>
    </nav>
  );
}
