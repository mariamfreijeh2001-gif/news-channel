import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { absoluteUrl, pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { breadcrumbLd, graph, itemListLd } from '@/lib/seo/jsonld';
import { Pagination } from '@/components/ui/pagination';
import { JsonLd } from '@/components/ui/json-ld';
import { ViewBeacon } from '@/components/editorial/view-beacon';
import { ListingTitleBar } from '@/components/listing/title-bar';
import { LeadPackage } from '@/components/listing/lead-package';
import { River } from '@/components/listing/river';
import { ListingSidebar } from '@/components/listing/listing-sidebar';
import { EmptyState } from '@/components/listing/empty-state';

export const revalidate = 300;

const LEAD_COUNT = 3;
const PAGE_SIZE = 10;

type Props = { params: Promise<{ locale: string; category: string }>; searchParams: Promise<{ page?: string | string[] }> };

function parsePage(raw: string | string[] | undefined) {
  const n = Number(Array.isArray(raw) ? raw[0] : raw ?? 1);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, category: slug } = await params;
  const page = parsePage((await searchParams).page);
  const repo = await getRepository();
  const category = await repo.getCategory(slug);
  if (!category) return {};
  const l = locale as Locale;
  const name = pick(l, category, 'name') || category.name;
  const { total } = await repo.listArticles({ locale: l, category: slug, pageSize: 1 });
  const pageCount = Math.max(1, Math.ceil(Math.max(0, total - LEAD_COUNT) / PAGE_SIZE));
  const path = (p: number) => (p > 1 ? `/${slug}?page=${p}` : `/${slug}`);
  return {
    ...pageMetadata({
      title: page > 1 ? `${category.seoTitle ?? name} – ${page}` : category.seoTitle ?? name,
      description: category.seoDescription ?? pick(l, category, 'description') ?? undefined,
      path: path(page),
      locale: l,
      noindex: page > 1,
    }),
    pagination: {
      previous: page > 1 ? absoluteUrl(path(page - 1), l) : undefined,
      next: page < pageCount ? absoluteUrl(path(page + 1), l) : undefined,
    },
  };
}

/** Most-read stories from this section when there are enough of them, otherwise the site-wide list. */
function sectionTrending(all: ArticleSummary[], slug: string, limit = 5) {
  const own = all.filter((a) => a.category?.slug === slug);
  return (own.length >= 3 ? own : all).slice(0, limit);
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { locale, category: slug } = await params;
  const page = parsePage((await searchParams).page);
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const category = await repo.getCategory(slug);
  if (!category) notFound();
  const [t, tl, ts, lead, pool, trendingAll, settings] = await Promise.all([
    getTranslations('category'),
    getTranslations('listing'),
    getTranslations('site'),
    repo.listArticles({ locale: l, category: slug, pageSize: LEAD_COUNT }),
    // Enough of the section to build the topic strip; not what the river paginates over.
    repo.listArticles({ locale: l, category: slug, pageSize: 60 }),
    repo.getTrending(l, 30),
    repo.getSettings(),
  ]);
  const leadIds = lead.items.map((a) => a.id);
  const river = await repo.listArticles({ locale: l, category: slug, page, pageSize: PAGE_SIZE, exclude: leadIds });
  if (page > 1 && page > river.pageCount) notFound();

  const name = pick(l, category, 'name') || category.name;
  const description = pick(l, category, 'description') || null;
  const total = lead.total;
  const showLead = page === 1 && lead.items.length > 0;
  const trending = sectionTrending(trendingAll, slug);
  const categories = total === 0 ? (await repo.listCategories()).filter((c) => c.showInNav && c.slug !== slug) : [];
  const onPage = [...(showLead ? lead.items : []), ...river.items];

  return (
    <>
      <ViewBeacon path={`/${slug}`} locale={locale} />
      <JsonLd data={graph(breadcrumbLd([{ name: 'Home', path: '/' }, { name, path: `/${slug}` }], l), itemListLd(onPage, l, name))} />

      <ListingTitleBar
        title={name}
        description={description}
        aside={
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {total > 0 ? <span>{tl('stories', { count: total })}</span> : null}
            <a href={`/feed.xml?section=${slug}&lang=${locale}`} className="hover:text-accent">
              {t('feed', { name })} ↗
            </a>
          </span>
        }
      />

      {total === 0 ? (
        <EmptyState
          className="mt-8"
          title={tl('sectionEmpty')}
          body={tl('moreSections')}
          links={[...categories.map((c) => ({ href: `/${c.slug}`, label: pick(l, c, 'name') || c.name })), { href: '/latest', label: ts('latest') }]}
        />
      ) : null}

      {showLead ? <LeadPackage articles={lead.items} hideCategory /> : null}

      {river.items.length ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <River title={t('latestIn', { name })} articles={river.items} hideCategory />
            <Pagination page={river.page} pageCount={river.pageCount} basePath={`/${slug}`} />
          </div>
          <ListingSidebar trending={trending} settings={settings} topics={{ articles: pool.items, title: tl('topicsInSection') }} source={`section:${slug}`} />
        </div>
      ) : total > 0 ? (
        // A thin section: the lead package already shows everything, so the sidebar blocks spread across the full width.
        <ListingSidebar
          className="mt-8 lg:grid lg:grid-cols-3 lg:items-start lg:gap-10 lg:border-s-0 lg:ps-0"
          trending={trending}
          settings={settings}
          topics={{ articles: pool.items, title: tl('topicsInSection') }}
          source={`section:${slug}`}
        />
      ) : null}
    </>
  );
}
