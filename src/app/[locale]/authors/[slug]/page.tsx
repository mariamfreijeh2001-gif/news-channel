import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { absoluteUrl, pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { graph, personLd } from '@/lib/seo/jsonld';
import { JsonLd } from '@/components/ui/json-ld';
import { Pagination } from '@/components/ui/pagination';
import { AuthorHeader } from '@/components/listing/author-header';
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
  const author = await repo.getAuthor(slug);
  if (!author) return {};
  const l = locale as Locale;
  const name = pick(l, author, 'name') || author.name;
  const { pageCount } = await repo.listArticles({ locale: l, author: slug, page, pageSize: PAGE_SIZE });
  const path = (p: number) => (p > 1 ? `/authors/${slug}?page=${p}` : `/authors/${slug}`);
  return {
    ...pageMetadata({
      title: page > 1 ? `${name} – ${page}` : name,
      description: (l === 'ar' ? author.bioAr || author.bio : author.bio) ?? undefined,
      path: path(page),
      locale: l,
      noindex: page > 1,
      type: 'profile',
    }),
    pagination: {
      previous: page > 1 ? absoluteUrl(path(page - 1), l) : undefined,
      next: page < pageCount ? absoluteUrl(path(page + 1), l) : undefined,
    },
  };
}

export default async function AuthorPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const page = parsePage((await searchParams).page);
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const author = await repo.getAuthor(slug);
  if (!author) notFound();
  const [t, list, trending, settings] = await Promise.all([
    getTranslations('authors'),
    repo.listArticles({ locale: l, author: slug, page, pageSize: PAGE_SIZE }),
    repo.getTrending(l, 5),
    repo.getSettings(),
  ]);
  if (page > 1 && page > list.pageCount) notFound();
  const name = pick(l, author, 'name') || author.name;
  // Keep the author's own stories out of "Most read" so the sidebar adds something new.
  const others = trending.filter((a) => !a.authors.some((x) => x.slug === slug));
  return (
    <>
      <JsonLd data={graph(personLd(author, list.items, l))} />
      <AuthorHeader author={author} count={list.total} />
      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-8">
          {list.items.length ? (
            <>
              <River title={t('latestBy', { name })} articles={list.items} />
              <Pagination page={list.page} pageCount={list.pageCount} basePath={`/authors/${slug}`} />
            </>
          ) : (
            <EmptyState title={t('noArticles', { name })} links={[{ href: '/authors', label: t('title') }]} />
          )}
        </div>
        <ListingSidebar trending={others.length >= 3 ? others : trending} settings={settings} source={`author:${slug}`} />
      </div>
    </>
  );
}
