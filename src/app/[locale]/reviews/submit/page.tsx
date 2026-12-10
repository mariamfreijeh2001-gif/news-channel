import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pageMetadata } from '@/lib/seo/metadata';
import { SubmissionForm } from '@/components/forms/submission-form';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ company?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'reviews' });
  return pageMetadata({ title: t('submitTitle'), description: t('submitIntro'), path: '/reviews/submit', locale: locale as Locale, noindex: true });
}

export default async function SubmitReviewPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { company } = await searchParams;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations('reviews');
  const tf = await getTranslations('forms');
  const companies = await (await getRepository()).listCompanies();
  const reviewKinds = ['customer_review', 'testimonial', 'letter_of_appreciation', 'partner_recommendation', 'product_feedback', 'letter_to_editor'] as const;
  return (
    <div className="mx-auto max-w-2xl">
      <header className="border-b border-ink py-8">
        <h1 className="font-serif text-headline font-medium">{t('submitTitle')}</h1>
        <p className="mt-3 font-serif text-dek text-ink-soft">{t('submitIntro')}</p>
      </header>
      <div className="py-8">
        <SubmissionForm
          endpoint="/api/reviews"
          fixed={{}}
          fields={[
            { name: 'kind', label: tf('kind'), type: 'select', required: true, options: reviewKinds.map((k) => ({ value: k, label: t(`kinds.${k}`) })) },
            { name: 'company', label: tf('company'), type: 'select', defaultValue: company ?? '', options: [{ value: '', label: '—' }, ...companies.map((c) => ({ value: c.slug, label: l === 'ar' ? c.nameAr || c.name : c.name }))] },
            { name: 'name', label: tf('name'), required: true },
            { name: 'email', label: tf('email'), type: 'email', required: true },
            { name: 'organization', label: tf('organization') },
            { name: 'title', label: tf('role') },
            { name: 'headline', label: tf('subject') },
            { name: 'body', label: tf('message'), type: 'textarea', required: true },
            { name: 'rating', label: tf('rating'), type: 'number' },
          ]}
          consentLabel={tf('consent')}
        />
      </div>
    </div>
  );
}
