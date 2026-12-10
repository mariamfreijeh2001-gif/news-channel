import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { absoluteUrl } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { breadcrumbLd, graph, itemListLd } from '@/lib/seo/jsonld';
import { Pagination } from '@/components/ui/pagination';
import { JsonLd } from '@/components/ui/json-ld';
import { ViewBeacon } from '@/components/editorial/view-beacon';
import { ListingTitleBar } from '@/components/listing/title-bar';
import { DayRiver } from '@/components/listing/day-river';
import { ListingSidebar } from '@/components/listing/listing-sidebar';
import { EmptyState } from '@/components/listing/empty-state';

export const revalidate = 300;

const PAGE_SIZE = 20;

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ page?: string | string[] }> };

function parsePage(raw: string | string[] | undefined) {
  const n = Number(Array.isArray(raw) ? raw[0] : raw ?? 1);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = parsePage((await searchParams).page);
  const l = locale as Locale;
  const t = await getTranslations({ locale, namespace: 'listing' });
  const { pageCount } = await (await getRepository()).listArticles({ locale: l, page, pageSize: PAGE_SIZE });
  const path = (p: number) => (p > 1 ? `/latest?page=${p}` : '/latest');
  return {
    ...pageMetadata({
      title: page > 1 ? `${t('latestTitle')} – ${page}` : t('latestTitle'),
      description: t('latestIntro'),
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

export default async function LatestPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const page = parsePage((await searchParams).page);
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const [t, ts, th, list, trending, settings] = await Promise.all([
    getTranslations('listing'),
    getTranslations('site'),
    getTranslations('home'),
    repo.listArticles({ locale: l, page, pageSize: PAGE_SIZE }),
    repo.getTrending(l, 5),
    repo.getSettings(),
  ]);
  if (page > 1 && page > list.pageCount) notFound();
  const title = t('latestTitle');
  const categories = list.total === 0 ? (await repo.listCategories()).filter((c) => c.showInNav) : [];

  return (
    <>
      <ViewBeacon path="/latest" locale={locale} />
      <JsonLd data={graph(breadcrumbLd([{ name: 'Home', path: '/' }, { name: title, path: '/latest' }], l), itemListLd(list.items, l, title))} />

      <ListingTitleBar
        title={title}
        description={t('latestIntro')}
        aside={
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {list.total > 0 ? <span>{t('stories', { count: list.total })}</span> : null}
            <a href={`/feed.xml?lang=${locale}`} className="hover:text-accent">
              RSS ↗
            </a>
          </span>
        }
      />

      {list.items.length ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <DayRiver articles={list.items} />
            <Pagination page={list.page} pageCount={list.pageCount} basePath="/latest" />
          </div>
          <ListingSidebar trending={trending} settings={settings} topics={{ articles: list.items, title: th('topics') }} source="latest" />
        </div>
      ) : (
        <EmptyState className="mt-8" title={ts('noResults')} links={categories.map((c) => ({ href: `/${c.slug}`, label: l === 'ar' ? c.nameAr || c.name : c.name }))} />
      )}
    </>
  );
}
