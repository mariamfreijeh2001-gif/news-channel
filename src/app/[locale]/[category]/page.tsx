import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { breadcrumbLd, graph, itemListLd } from '@/lib/seo/jsonld';
import { ArticleCard } from '@/components/editorial/article-card';
import { Pagination } from '@/components/ui/pagination';
import { JsonLd } from '@/components/ui/json-ld';
import { ViewBeacon } from '@/components/editorial/view-beacon';

export const revalidate = 300;

type Props = { params: Promise<{ locale: string; category: string }>; searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, category: slug } = await params;
  const { page } = await searchParams;
  const repo = await getRepository();
  const category = slug === 'latest' ? { slug: 'latest', name: 'Latest', nameAr: 'الأحدث', description: null, descriptionAr: null, seoTitle: null, seoDescription: null } : await repo.getCategory(slug);
  if (!category) return {};
  const l = locale as Locale;
  const name = pick(l, category, 'name') || category.name;
  return pageMetadata({
    title: category.seoTitle ?? name,
    description: category.seoDescription ?? pick(l, category, 'description') ?? undefined,
    path: `/${slug}`,
    locale: l,
    noindex: Number(page ?? 1) > 1,
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { locale, category: slug } = await params;
  const { page: pageParam } = await searchParams;
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const t = await getTranslations('category');
  const ts = await getTranslations('site');
  const isLatest = slug === 'latest';
  const category = isLatest ? null : await repo.getCategory(slug);
  if (!isLatest && !category) notFound();
  const page = Math.max(1, Number(pageParam ?? 1) || 1);
  const list = await repo.listArticles({
    locale: l,
    page,
    pageSize: 13,
    ...(isLatest ? {} : { category: slug }),
  });
  const items = list.items;
  const name = isLatest ? ts('latest') : pick(l, category!, 'name') || category!.name;
  const description = isLatest ? null : pick(l, category!, 'description');
  const [lead, ...rest] = page === 1 ? items : [null, ...items];

  return (
    <>
      <ViewBeacon path={`/${slug}`} locale={locale} />
      <JsonLd data={graph(breadcrumbLd([{ name: 'Home', path: '/' }, { name, path: `/${slug}` }], l), itemListLd(items, l, name))} />

      {/* Section title bar */}
      <header className="mt-4 border-b border-rule pb-4 md:mt-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h1 className="border-s-4 border-accent ps-3 font-sans text-3xl font-extrabold leading-none tracking-tight text-ink md:text-4xl">{name}</h1>
          {!isLatest ? (
            <a href={`/feed.xml?section=${slug}&lang=${locale}`} className="font-sans text-meta font-semibold text-muted hover:text-accent">
              {t('feed', { name })} ↗
            </a>
          ) : null}
        </div>
        {description ? <p className="mt-3 max-w-2xl font-serif text-dek leading-snug text-ink-soft">{description}</p> : null}
      </header>

      {!items.length ? <p className="py-16 text-center font-serif text-dek text-muted">{ts('noResults')}</p> : null}

      {lead ? (
        <section className="border-b border-rule py-6">
          <ArticleCard article={lead} variant="lead" priority hideCategory={!isLatest} />
        </section>
      ) : null}

      <section className="grid gap-x-5 gap-y-8 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.filter(Boolean).map((a) => (
          <ArticleCard key={a!.id} article={a!} variant="standard" size="sm" hideCategory={!isLatest} showExcerpt />
        ))}
      </section>
      <Pagination page={list.page} pageCount={list.pageCount} basePath={`/${slug}`} />
    </>
  );
}
