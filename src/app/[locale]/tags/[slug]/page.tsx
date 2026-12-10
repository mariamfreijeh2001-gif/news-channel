import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { ArticleCard } from '@/components/editorial/article-card';
import { Pagination } from '@/components/ui/pagination';

export const revalidate = 300;
type Props = { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const tag = await (await getRepository()).getTag(slug);
  if (!tag) return {};
  const l = locale as Locale;
  return pageMetadata({ title: pick(l, tag, 'name') || tag.name, path: `/tags/${slug}`, locale: l });
}

export default async function TagPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const { page: pageParam } = await searchParams;
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const tag = await repo.getTag(slug);
  if (!tag) notFound();
  const ts = await getTranslations('site');
  const page = Math.max(1, Number(pageParam ?? 1) || 1);
  const list = await repo.listArticles({ locale: l, tag: slug, page, pageSize: 12 });
  return (
    <>
      <header className="border-b border-ink py-8">
        <p className="font-sans text-kicker uppercase tracking-kicker text-muted">{l === 'ar' ? 'موضوع' : 'Topic'}</p>
        <h1 className="mt-1 font-serif text-headline font-medium">{pick(l, tag, 'name') || tag.name}</h1>
      </header>
      {!list.items.length ? <p className="py-16 text-center font-serif text-dek text-muted">{ts('noResults')}</p> : null}
      <section className="grid gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {list.items.map((a) => (
          <ArticleCard key={a.id} article={a} variant="standard" />
        ))}
      </section>
      <Pagination page={list.page} pageCount={list.pageCount} basePath={`/tags/${slug}`} />
    </>
  );
}
