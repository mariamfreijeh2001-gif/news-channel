import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pageMetadata } from '@/lib/seo/metadata';
import { SubmissionForm } from '@/components/forms/submission-form';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const page = await (await getRepository()).getPage(locale as Locale, 'submit-a-story');
  return pageMetadata({ title: page?.title ?? 'Submit a story', description: page?.subtitle, path: '/submit', locale: locale as Locale });
}

export default async function SubmitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const tf = await getTranslations('forms');
  const page = await (await getRepository()).getPage(l, 'submit-a-story');
  const kinds = ['story_pitch', 'press_release', 'letter'] as const;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <header className="border-b border-ink py-8">
          <h1 className="font-serif text-headline font-medium">{page?.title ?? (l === 'ar' ? 'أرسل قصة' : 'Submit a story')}</h1>
          {page?.subtitle ? <p className="mt-3 font-serif text-dek text-ink-soft">{page.subtitle}</p> : null}
        </header>
        {page ? <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: page.bodyHtml }} /> : null}
      </div>
      <div className="lg:col-span-5 lg:border-s lg:border-rule lg:ps-8 lg:pt-10">
        <SubmissionForm
          fixed={{}}
          fields={[
            { name: 'kind', label: tf('kind'), type: 'select', required: true, options: kinds.map((k) => ({ value: k, label: tf(`submissionKinds.${k}`) })) },
            { name: 'name', label: tf('name'), required: true },
            { name: 'email', label: tf('email'), type: 'email', required: true },
            { name: 'organization', label: tf('organization') },
            { name: 'subject', label: tf('subject'), required: true },
            { name: 'message', label: tf('message'), type: 'textarea', required: true, rows: 10 },
          ]}
        />
      </div>
    </div>
  );
}
