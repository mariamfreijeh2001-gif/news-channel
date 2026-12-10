import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pageMetadata } from '@/lib/seo/metadata';
import { CompanyRow } from '@/components/editorial/company-row';
import { SectionHeading } from '@/components/editorial/section-heading';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'companies' });
  return pageMetadata({ title: t('title'), description: t('intro'), path: '/companies', locale: locale as Locale });
}

export default async function CompaniesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('companies');
  const companies = await (await getRepository()).listCompanies();
  const ours = companies.filter((c) => c.isAffiliated && c.kind !== 'project' && c.kind !== 'partner');
  const projects = companies.filter((c) => c.kind === 'project');
  const partners = companies.filter((c) => c.kind === 'partner' || (!c.isAffiliated && c.kind !== 'project'));
  const groups = [
    { title: t('ours'), items: ours },
    { title: t('projects'), items: projects },
    { title: t('partners'), items: partners },
  ].filter((g) => g.items.length);
  return (
    <>
      <header className="border-b border-ink py-8">
        <h1 className="font-serif text-headline font-medium">{t('title')}</h1>
        <p className="mt-3 max-w-2xl font-serif text-dek text-ink-soft">{t('intro')}</p>
      </header>
      {groups.map((g) => (
        <section key={g.title} className="mt-10">
          <SectionHeading title={g.title} />
          <div className="divide-y divide-rule">
            {g.items.map((c) => (
              <CompanyRow key={c.slug} company={c} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
