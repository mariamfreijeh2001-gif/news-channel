import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';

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
  const t = await getTranslations('authors');
  const authors = await (await getRepository()).listAuthors();
  return (
    <>
      <header className="border-b border-ink py-8">
        <h1 className="font-serif text-headline font-medium">{t('title')}</h1>
        <p className="mt-3 max-w-2xl font-serif text-dek text-ink-soft">{t('intro')}</p>
      </header>
      <ul className="divide-y divide-rule">
        {authors.map((a) => (
          <li key={a.slug} className="grid gap-4 py-6 sm:grid-cols-12">
            <div className="sm:col-span-2">
              {a.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.avatarUrl} alt="" className="h-20 w-20 object-cover grayscale" loading="lazy" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center border border-rule font-serif text-2xl">{a.name.slice(0, 1)}</div>
              )}
            </div>
            <div className="sm:col-span-10">
              <p className="font-sans text-kicker uppercase tracking-kicker text-muted">{a.isStaff ? t('staff') : t('contributor')}</p>
              <h2 className="mt-1 font-serif text-card font-medium">
                <Link href={`/authors/${a.slug}`} className="headline-link">
                  {pick(l, a, 'name') || a.name}
                </Link>
              </h2>
              {a.title ? <p className="font-sans text-meta text-muted">{pick(l, a, 'title') || a.title}</p> : null}
              {a.bio ? <p className="mt-2 max-w-2xl font-serif text-base text-ink-soft">{l === 'ar' ? a.bioAr || a.bio : a.bio}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
