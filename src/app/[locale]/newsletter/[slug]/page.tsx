import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { formatDate } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { NewsletterForm } from '@/components/forms/newsletter-form';

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const issue = await (await getRepository()).getNewsletterIssue(slug);
  if (!issue) return {};
  return pageMetadata({ title: issue.subject, path: `/newsletter/${slug}`, locale: locale as Locale });
}

export default async function NewsletterIssuePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const issue = await (await getRepository()).getNewsletterIssue(slug);
  if (!issue) notFound();
  return (
    <article className="mx-auto max-w-2xl">
      <header className="border-b border-ink py-8">
        <p className="font-sans text-meta text-muted">{formatDate(issue.sentAt, l, 'long')}</p>
        <h1 className="mt-2 font-serif text-headline font-medium leading-tight">{issue.subject}</h1>
      </header>
      <div className="prose mt-6" dir={issue.locale === 'ar' ? 'rtl' : 'ltr'} lang={issue.locale} dangerouslySetInnerHTML={{ __html: issue.bodyHtml }} />
      <div className="mt-10 border-y-2 border-ink py-6">
        <NewsletterForm source="newsletter-archive" />
      </div>
    </article>
  );
}
