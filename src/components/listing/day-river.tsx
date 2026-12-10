import { useLocale, useTranslations } from 'next-intl';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';

const ZONE = 'Asia/Qatar';

function dayKey(d: Date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

/**
 * Groups a chronological list by publication day, with Today / Yesterday
 * headings for the two most recent days and "Weekday, D Month" after that,
 * and exposes the time of day for each entry. Exported for unit tests.
 */
export function groupByDay(articles: ArticleSummary[], locale: Locale, now = new Date()) {
  const intl = locale === 'ar' ? 'ar-QA' : 'en-GB';
  const today = dayKey(now);
  const yesterday = dayKey(new Date(now.getTime() - 86_400_000));
  const thisYear = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric' }).format(now);
  const timeFmt = new Intl.DateTimeFormat(intl, { timeZone: ZONE, hour: '2-digit', minute: '2-digit' });
  const groups: { key: string; kind: 'today' | 'yesterday' | 'date'; label: string; iso: string; items: { article: ArticleSummary; time: string }[] }[] = [];
  for (const article of articles) {
    const d = new Date(article.publishedAt);
    if (Number.isNaN(d.getTime())) continue;
    const key = dayKey(d);
    let group = groups[groups.length - 1];
    if (!group || group.key !== key) {
      const sameYear = key.slice(0, 4) === thisYear;
      const label = new Intl.DateTimeFormat(intl, { timeZone: ZONE, weekday: 'long', day: 'numeric', month: 'long', ...(sameYear ? {} : { year: 'numeric' }) }).format(d);
      group = { key, kind: key === today ? 'today' : key === yesterday ? 'yesterday' : 'date', label, iso: key, items: [] };
      groups.push(group);
    }
    group.items.push({ article, time: timeFmt.format(d) });
  }
  return groups;
}

/** /latest: the river grouped by day with a time-of-day column at the start of every row. */
export function DayRiver({ articles, hideCategory }: { articles: ArticleSummary[]; hideCategory?: boolean }) {
  const t = useTranslations('listing');
  const locale = useLocale() as Locale;
  const groups = groupByDay(articles, locale);
  if (!groups.length) return null;
  return (
    <div className="flex flex-col gap-8">
      {groups.map((g) => (
        <section key={g.key} aria-labelledby={`day-${g.key}`}>
          <h2
            id={`day-${g.key}`}
            className="flex items-baseline gap-3 border-b-2 border-ink pb-1.5 font-sans text-base font-extrabold uppercase leading-none tracking-[0.04em] text-ink"
          >
            <time dateTime={g.iso}>{g.kind === 'today' ? t('today') : g.kind === 'yesterday' ? t('yesterday') : g.label}</time>
            {g.kind !== 'date' ? <span className="text-xs font-semibold normal-case tracking-normal text-muted">{g.label}</span> : null}
          </h2>
          <ol className="divide-y divide-rule">
            {g.items.map(({ article, time }) => (
              <li key={article.id} className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[4.25rem_minmax(0,1fr)] sm:gap-x-4">
                <time dateTime={article.publishedAt} className="pt-3.5 font-sans text-xs font-semibold text-muted tabular-nums sm:text-sm">
                  {time}
                </time>
                <ArticleCard article={article} variant="horizontal" hideCategory={hideCategory} />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
