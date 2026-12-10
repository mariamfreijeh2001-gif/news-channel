import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'feeds' });
  return pageMetadata({ title: t('title'), description: t('intro'), path: '/feeds', locale: locale as Locale });
}

export default async function FeedsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations('feeds');
  const categories = await (await getRepository()).listCategories();
  return (
    <div className="mx-auto max-w-2xl">
      <header className="border-b border-ink py-8">
        <h1 className="font-serif text-headline font-medium">{t('title')}</h1>
        <p className="mt-3 font-serif text-dek text-ink-soft">{t('intro')}</p>
      </header>
      <ul className="mt-6 divide-y divide-rule font-sans text-sm">
        <li className="flex justify-between py-3">
          <span>{t('all')}</span>
          <code className="text-muted">
            <a href={`/feed.xml?lang=${l}`} className="underline hover:text-accent">/feed.xml?lang={l}</a>
          </code>
        </li>
        {categories.map((c) => (
          <li key={c.slug} className="flex justify-between py-3">
            <span>{pick(l, c, 'name') || c.name}</span>
            <code className="text-muted">
              <a href={`/feed.xml?section=${c.slug}&lang=${l}`} className="underline hover:text-accent">/feed.xml?section={c.slug}&amp;lang={l}</a>
            </code>
          </li>
        ))}
      </ul>
    </div>
  );
}
