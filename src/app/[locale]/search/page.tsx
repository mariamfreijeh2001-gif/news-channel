import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pageMetadata } from '@/lib/seo/metadata';
import { ArticleCard } from '@/components/editorial/article-card';
import { SearchForm } from '@/components/layout/search-form';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'search' });
  return pageMetadata({ title: t('title'), path: '/search', locale: locale as Locale, noindex: true });
}

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { q = '' } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations('search');
  const query = q.trim().slice(0, 100);
  const results = query.length >= 2 ? await (await getRepository()).search(locale as Locale, query, 30) : [];
  return (
    <>
      <header className="border-b border-ink py-8">
        <h1 className="font-serif text-headline font-medium">{t('title')}</h1>
        <div className="mt-4 max-w-xl">
          <SearchForm defaultValue={query} autoFocus expanded />
        </div>
        <p className="mt-3 font-sans text-meta text-muted" aria-live="polite">
          {query ? (results.length ? t('results', { count: results.length, query }) : t('empty', { query })) : t('prompt')}
        </p>
      </header>
      <section className="divide-y divide-rule">
        {results.map((a) => (
          <ArticleCard key={a.id} article={a} variant="horizontal" />
        ))}
      </section>
    </>
  );
}
