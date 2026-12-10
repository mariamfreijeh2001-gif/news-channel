import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { formatDate } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { breadcrumbLd, graph } from '@/lib/seo/jsonld';
import { JsonLd } from '@/components/ui/json-ld';

export const revalidate = 3600;
type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = await (await getRepository()).getPage(locale as Locale, slug);
  if (!page) return {};
  return pageMetadata({ title: page.seoTitle ?? page.title, description: page.seoDescription ?? page.subtitle, path: `/about/${slug}`, locale: locale as Locale });
}

export default async function AboutPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const [page, pages] = await Promise.all([repo.getPage(l, slug), repo.listPages(l)]);
  if (!page) notFound();
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([{ name: 'Home', path: '/' }, { name: page.title, path: `/about/${slug}` }], l))} />
      <div className="grid gap-10 lg:grid-cols-12">
        <nav aria-label="About" className="lg:col-span-3 lg:border-e lg:border-rule lg:pe-6 lg:pt-10">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 border-b border-rule py-4 font-sans text-sm lg:block lg:space-y-2 lg:border-0 lg:py-0">
            {pages.map((p) => (
              <li key={p.slug}>
                <Link href={`/about/${p.slug}`} className={p.slug === slug ? 'font-semibold text-accent' : 'hover:text-accent'}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article className="max-w-3xl lg:col-span-8">
          <header className="border-b border-ink py-8">
            <h1 className="font-serif text-headline font-medium leading-tight">{page.title}</h1>
            {page.subtitle ? <p className="mt-3 font-serif text-dek text-ink-soft">{page.subtitle}</p> : null}
            <p className="mt-3 font-sans text-meta text-muted">
              {l === 'ar' ? 'آخر تحديث' : 'Last updated'} {formatDate(page.updatedAt, l, 'long')}
            </p>
          </header>
          <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
        </article>
      </div>
    </>
  );
}
