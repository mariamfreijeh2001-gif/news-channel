import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Company, Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { Kicker } from './kicker';

export function CompanyRow({ company }: { company: Company }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('companies');
  return (
    <article className="grid gap-4 py-5 sm:grid-cols-12 sm:items-center">
      <div className="sm:col-span-2">
        {company.logo?.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={company.logo.url} alt={`${company.name} logo`} className="h-10 w-auto max-w-[8rem] object-contain" loading="lazy" />
        ) : (
          <span className="font-serif text-xl">{company.name}</span>
        )}
      </div>
      <div className="sm:col-span-7">
        <Kicker tone="muted">
          {t(`kind.${company.kind}`)} · {t(`status.${company.status}`)}
        </Kicker>
        <h3 className="mt-1 font-serif text-card font-medium leading-tight">
          <Link href={`/companies/${company.slug}`} className="headline-link">
            {pick(locale, company, 'name') || company.name}
          </Link>
        </h3>
        {company.tagline ? <p className="mt-1 font-serif text-base text-ink-soft">{pick(locale, company, 'tagline') || company.tagline}</p> : null}
      </div>
      <div className="font-sans text-meta text-muted sm:col-span-3 sm:text-end">
        {company.industry}
        {company.isAffiliated ? <div className="mt-1 text-accent">{locale === 'ar' ? 'مملوكة لناشرنا' : 'Owned by our publisher'}</div> : null}
      </div>
    </article>
  );
}
