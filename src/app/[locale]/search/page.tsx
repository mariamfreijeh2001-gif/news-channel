import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { ArticleKind, ArticleSummary, Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { ArticleCard } from '@/components/editorial/article-card';
import { SearchForm } from '@/components/layout/search-form';
import { Pagination } from '@/components/ui/pagination';
import { ListingTitleBar } from '@/components/listing/title-bar';
import { FilterChips, type FilterChip } from '@/components/listing/filter-chips';
import { EmptyState } from '@/components/listing/empty-state';

const PAGE_SIZE = 10;
/** How deep the archive search goes before paginating; filters apply within this set. */
const SEARCH_DEPTH = 200;

type Raw = string | string[] | undefined;
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: Raw; section?: Raw; kind?: Raw; page?: Raw }> };

const one = (v: Raw) => (Array.isArray(v) ? v[0] : v) ?? '';
const parsePage = (raw: Raw) => {
  const n = Number(one(raw) || 1);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
};
const KINDS: ArticleKind[] = ['news', 'feature', 'analysis', 'explainer', 'interview', 'opinion', 'company_news', 'customer_story', 'product_update', 'event', 'review'];

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const q = one((await searchParams).q).trim().slice(0, 100);
  const t = await getTranslations({ locale, namespace: 'search' });
  return pageMetadata({ title: q ? `${t('title')}: ${q}` : t('title'), path: '/search', locale: locale as Locale, noindex: true });
}

function countBy<K extends string>(items: ArticleSummary[], key: (a: ArticleSummary) => K | null | undefined) {
  const m = new Map<K, number>();
  for (const a of items) {
    const k = key(a);
    if (k) m.set(k, (m.get(k) ?? 0) + 1);
  }
  return m;
}

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);
  const l = locale as Locale;
  const query = one(sp.q).trim().slice(0, 100);
  const section = one(sp.section).slice(0, 60);
  const kindParam = one(sp.kind);
  const kind = (KINDS as string[]).includes(kindParam) ? (kindParam as ArticleKind) : '';
  const page = parsePage(sp.page);
  const repo = await getRepository();
  const [t, tl, ts, categories] = await Promise.all([getTranslations('search'), getTranslations('listing'), getTranslations('site'), repo.listCategories()]);

  const all = query.length >= 2 ? await repo.search(l, query, SEARCH_DEPTH) : [];
  const filtered = all.filter((a) => (!section || a.category?.slug === section) && (!kind || a.kind === kind));
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const results = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // Filter chips are derived from the full hit list so every chip leads somewhere.
  const sectionCounts = countBy(all.filter((a) => !kind || a.kind === kind), (a) => a.category?.slug);
  const kindCounts = countBy(all.filter((a) => !section || a.category?.slug === section), (a) => a.kind);
  const href = (next: { section?: string; kind?: string }) => {
    const qs: Record<string, string> = { q: query };
    const s = next.section ?? section;
    const k = next.kind ?? kind;
    if (s) qs.section = s;
    if (k) qs.kind = k;
    return { pathname: '/search', query: qs };
  };
  const categoryName = (slug: string) => {
    const c = categories.find((x) => x.slug === slug);
    return c ? pick(l, c, 'name') || c.name : slug;
  };
  const sectionChips: FilterChip[] = [
    { key: 'all', label: t('all'), href: href({ section: '' }), active: !section, count: all.filter((a) => !kind || a.kind === kind).length },
    ...Array.from(sectionCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([slug, n]) => ({ key: slug, label: categoryName(slug), href: href({ section: slug }), active: section === slug, count: n })),
  ];
  const kindChips: FilterChip[] = [
    { key: 'all', label: t('all'), href: href({ kind: '' }), active: !kind, count: all.filter((a) => !section || a.category?.slug === section).length },
    ...Array.from(kindCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([k, n]) => ({ key: k, label: tl(`kinds.${k}`), href: href({ kind: k }), active: kind === k, count: n })),
  ];
  const hasFilters = !!(section || kind);
  const navCategories = categories.filter((c) => c.showInNav);

  return (
    <>
      <ListingTitleBar title={t('title')}>
        <div className="mt-5 max-w-2xl">
          <SearchForm defaultValue={query} autoFocus={!query} expanded label={t('title')} placeholder={ts('searchPlaceholder')} />
        </div>
        <p className="mt-3 font-sans text-meta text-muted" aria-live="polite">
          {!query ? t('prompt') : query.length < 2 ? t('tooShort') : t('count', { count: filtered.length, query })}
          {hasFilters && query.length >= 2 ? (
            <>
              {' '}
              <a href={`/search?q=${encodeURIComponent(query)}`} className="font-semibold text-ink underline hover:text-accent">
                {t('clearFilters')}
              </a>
            </>
          ) : null}
        </p>
        {all.length ? (
          <div className="mt-4 flex flex-col gap-2">
            <FilterChips label={t('filterSection')} chips={sectionChips} />
            <FilterChips label={t('filterKind')} chips={kindChips} />
          </div>
        ) : null}
      </ListingTitleBar>

      {results.length ? (
        <section className="max-w-4xl" aria-label={t('title')}>
          <div className="divide-y divide-rule">
            {results.map((a) => (
              <ArticleCard key={a.id} article={a} variant="horizontal" />
            ))}
          </div>
          <Pagination page={current} pageCount={pageCount} basePath="/search" query={{ q: query, section: section || undefined, kind: kind || undefined }} />
        </section>
      ) : query.length >= 2 ? (
        <EmptyState
          className="mt-8"
          title={t('empty', { query })}
          body={t('suggestions')}
          links={[...navCategories.map((c) => ({ href: `/${c.slug}`, label: pick(l, c, 'name') || c.name })), { href: '/latest', label: t('browseLatest') }]}
        />
      ) : (
        <nav aria-label={ts('sections')} className="mt-8 flex flex-wrap gap-2">
          {navCategories.map((c) => (
            <a key={c.slug} href={l === 'ar' ? `/ar/${c.slug}` : `/${c.slug}`} className="inline-block border border-rule px-3 py-1.5 font-sans text-meta font-semibold text-ink hover:border-accent hover:text-accent">
              {pick(l, c, 'name') || c.name}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
