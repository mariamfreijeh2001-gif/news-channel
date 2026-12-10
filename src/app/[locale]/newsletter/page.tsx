import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { formatDate } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { SectionHeading } from '@/components/editorial/section-heading';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ status?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'newsletterPage' });
  return pageMetadata({ title: t('title'), description: t('intro'), path: '/newsletter', locale: locale as Locale });
}

export default async function NewsletterPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { status } = await searchParams;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations('newsletterPage');
  const repo = await getRepository();
  const [issues, settings] = await Promise.all([repo.listNewsletterIssues(l), repo.getSettings()]);
  const notice =
    status === 'confirmed' ? [t('confirmTitle'), t('confirmBody')] : status === 'unsubscribed' ? [t('unsubTitle'), t('unsubBody')] : status === 'invalid' ? [t('invalid'), ''] : null;
  return (
    <>
      {notice ? (
        <div role="status" className="mt-6 border border-ink p-4 font-sans text-sm">
          <strong>{notice[0]}</strong> {notice[1]}
        </div>
      ) : null}
      <header className="border-b border-ink py-8">
        <p className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">{t('title')}</p>
        <h1 className="mt-2 font-serif text-headline font-medium">{l === 'ar' ? settings.newsletterNameAr : settings.newsletterName}</h1>
        <p className="mt-3 max-w-2xl font-serif text-dek text-ink-soft">{t('intro')}</p>
        <div className="mt-6 max-w-md">
          <NewsletterForm source="newsletter-page" />
        </div>
      </header>
      <section className="mt-10">
        <SectionHeading title={t('archive')} />
        {issues.length ? (
          <ul className="divide-y divide-rule">
            {issues.map((i) => (
              <li key={i.slug} className="grid gap-2 py-4 sm:grid-cols-12">
                <time dateTime={i.sentAt} className="font-sans text-meta text-muted sm:col-span-3">
                  {formatDate(i.sentAt, l, 'short')}
                </time>
                <div className="sm:col-span-9">
                  <h3 className="font-serif text-card font-medium">
                    <Link href={`/newsletter/${i.slug}`} className="headline-link">
                      {i.subject}
                    </Link>
                  </h3>
                  {i.preheader ? <p className="font-serif text-base text-ink-soft">{i.preheader}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-4 font-serif text-muted">{l === 'ar' ? 'لم تُرسل أي نشرة بعد.' : 'No editions have been sent yet.'}</p>
        )}
      </section>
    </>
  );
}
