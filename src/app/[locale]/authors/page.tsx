import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pageMetadata } from '@/lib/seo/metadata';
import { ListingTitleBar } from '@/components/listing/title-bar';
import { AuthorGridCard } from '@/components/listing/author-grid-card';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'authors' });
  return pageMetadata({ title: t('title'), description: t('intro'), path: '/authors', locale: locale as Locale });
}

export default async function AuthorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const [t, authors] = await Promise.all([getTranslations('authors'), repo.listAuthors()]);
  // One cheap count query per author; staff first, then alphabetical.
  const counts = await Promise.all(authors.map((a) => repo.listArticles({ locale: l, author: a.slug, pageSize: 1 }).then((r) => r.total)));
  const rows = authors
    .map((author, i) => ({ author, count: counts[i] ?? 0 }))
    .sort((a, b) => Number(b.author.isStaff) - Number(a.author.isStaff) || b.count - a.count || a.author.name.localeCompare(b.author.name));
  return (
    <>
      <ListingTitleBar title={t('title')} description={t('intro')} />
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ author, count }) => (
          <li key={author.slug}>
            <AuthorGridCard author={author} count={count} />
          </li>
        ))}
      </ul>
    </>
  );
}
