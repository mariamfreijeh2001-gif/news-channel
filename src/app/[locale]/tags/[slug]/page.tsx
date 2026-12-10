import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { absoluteUrl, pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { breadcrumbLd, graph, itemListLd } from '@/lib/seo/jsonld';
import { Pagination } from '@/components/ui/pagination';
import { JsonLd } from '@/components/ui/json-ld';
import { ListingTitleBar } from '@/components/listing/title-bar';
import { River } from '@/components/listing/river';
import { ListingSidebar } from '@/components/listing/listing-sidebar';
import { EmptyState } from '@/components/listing/empty-state';

export const revalidate = 300;

const PAGE_SIZE = 10;

type Props = { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ page?: string | string[] }> };

function parsePage(raw: string | string[] | undefined) {
  const n = Number(Array.isArray(raw) ? raw[0] : raw ?? 1);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = parsePage((await searchParams).page);
  const repo = await getRepository();
  const tag = await repo.getTag(slug);
  if (!tag) return {};
  const l = locale as Locale;
  const name = pick(l, tag, 'name') || tag.name;
  const t = await getTranslations({ locale, namespace: 'tags' });
  const { pageCount } = await repo.listArticles({ locale: l, tag: slug, page, pageSize: PAGE_SIZE });
  const path = (p: number) => (p > 1 ? `/tags/${slug}?page=${p}` : `/tags/${slug}`);
  return {
    ...pageMetadata({
      title: page > 1 ? `${t('topic')}: ${name} – ${page}` : `${t('topic')}: ${name}`,
      description: t('intro', { name }),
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

export default async function TagPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const page = parsePage((await searchParams).page);
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const tag = await repo.getTag(slug);
  if (!tag) notFound();
  const [t, tl, ts, list, pool, trending, settings] = await Promise.all([
    getTranslations('tags'),
    getTranslations('listing'),
    getTranslations('site'),
    repo.listArticles({ locale: l, tag: slug, page, pageSize: PAGE_SIZE }),
    repo.listArticles({ locale: l, tag: slug, pageSize: 60 }),
    repo.getTrending(l, 5),
    repo.getSettings(),
  ]);
  if (page > 1 && page > list.pageCount) notFound();
  const name = pick(l, tag, 'name') || tag.name;
  const categories = list.total === 0 ? (await repo.listCategories()).filter((c) => c.showInNav) : [];

  return (
    <>
      <JsonLd data={graph(breadcrumbLd([{ name: 'Home', path: '/' }, { name, path: `/tags/${slug}` }], l), itemListLd(list.items, l, name))} />
      <ListingTitleBar kicker={t('topic')} title={name} description={list.total ? t('intro', { name }) : null} aside={list.total > 0 ? <span>{tl('stories', { count: list.total })}</span> : null} />

      {list.items.length ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <River title={t('latestOn', { name })} articles={list.items} />
            <Pagination page={list.page} pageCount={list.pageCount} basePath={`/tags/${slug}`} />
          </div>
          <ListingSidebar trending={trending} settings={settings} topics={{ articles: pool.items, title: tl('relatedTopics'), exclude: [slug] }} source={`tag:${slug}`} />
        </div>
      ) : (
        <EmptyState
          className="mt-8"
          title={ts('noResults')}
          body={tl('moreSections')}
          links={[...categories.map((c) => ({ href: `/${c.slug}`, label: pick(l, c, 'name') || c.name })), { href: '/latest', label: ts('latest') }]}
        />
      )}
    </>
  );
}
