import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pageMetadata } from '@/lib/seo/metadata';
import { SubmissionForm } from '@/components/forms/submission-form';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const page = await (await getRepository()).getPage(locale as Locale, 'contact');
  return pageMetadata({ title: page?.title ?? 'Contact', description: page?.subtitle, path: '/contact', locale: locale as Locale });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const tf = await getTranslations('forms');
  const repo = await getRepository();
  const [page, settings] = await Promise.all([repo.getPage(l, 'contact'), repo.getSettings()]);
  const kinds = ['contact', 'partnership', 'correction_request', 'press_release'] as const;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <header className="border-b border-ink py-8">
          <h1 className="font-serif text-headline font-medium">{page?.title ?? (l === 'ar' ? 'اتصل بنا' : 'Contact')}</h1>
          {page?.subtitle ? <p className="mt-3 font-serif text-dek text-ink-soft">{page.subtitle}</p> : null}
        </header>
        {page ? <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: page.bodyHtml }} /> : null}
        <dl className="mt-6 divide-y divide-rule font-sans text-sm">
          {[
            [l === 'ar' ? 'التحرير' : 'Editorial', settings.contactEmail],
            [l === 'ar' ? 'الشراكات والاستفسارات الإعلامية' : 'Partnerships and media inquiries', settings.partnershipsEmail],
            [l === 'ar' ? 'التصحيحات' : 'Corrections', settings.editorialEmail],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className="grid grid-cols-5 gap-2 py-2">
                <dt className="col-span-2 text-muted">{k}</dt>
                <dd className="col-span-3">
                  <a href={`mailto:${v}`} className="underline hover:text-accent">
                    {v}
                  </a>
                </dd>
              </div>
            ))}
        </dl>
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
            { name: 'message', label: tf('message'), type: 'textarea', required: true },
          ]}
        />
      </div>
    </div>
  );
}
