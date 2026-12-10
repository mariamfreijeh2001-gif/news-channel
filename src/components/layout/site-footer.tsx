import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale, MenuItem, SiteSettings, SocialAccount } from '@/lib/content/types';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { SocialIcon } from '@/components/ui/social-icon';
import { Wordmark } from './wordmark';

function Column({
  title,
  items,
  locale,
  extra,
}: {
  title: string;
  items: MenuItem[];
  locale: Locale;
  extra?: React.ReactNode;
}) {
  return (
    <div className="col-span-1 md:col-span-3 lg:col-span-2">
      <h2 className="mb-3 inline-block border-b-2 border-accent pb-1 font-sans text-[0.75rem] font-bold uppercase tracking-[0.08em] text-white">
        {title}
      </h2>
      <ul className="space-y-2 font-sans text-sm text-white/70">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="hover:text-white hover:underline">
              {locale === 'ar' ? i.labelAr || i.label : i.label}
            </Link>
          </li>
        ))}
        {extra}
      </ul>
    </div>
  );
}

/**
 * Dark site footer: brand column (inverted wordmark, tagline, social icons,
 * newsletter), four link columns (sections, publication, participate, legal)
 * and a bottom bar with the copyright, publisher and disclosure link.
 */
export async function SiteFooter({
  settings,
  menus,
  socials,
}: {
  settings: SiteSettings;
  menus: {
    publication: MenuItem[];
    participate: MenuItem[];
    legal: MenuItem[];
    sections: MenuItem[];
  };
  socials: SocialAccount[];
}) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('site');
  const name = locale === 'ar' ? settings.nameAr : settings.name;
  const tagline = locale === 'ar' ? settings.taglineAr : settings.tagline;
  const owner = locale === 'ar' ? settings.ownerNameAr : settings.ownerName;
  const newsletterName = locale === 'ar' ? settings.newsletterNameAr : settings.newsletterName;
  const year = new Date().getFullYear();
  const footerSocials = socials.filter((s) => s.showInFooter);

  return (
    <footer className="on-dark mt-12 bg-header text-white">
      <div className="h-1 bg-accent" aria-hidden="true" />
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-12 md:gap-8">
        <div className="col-span-2 md:col-span-12 lg:col-span-4">
          <Link href="/" className="inline-block" aria-label={name}>
            <Wordmark locale={locale} name={name} size="sm" inverted />
          </Link>
          <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-white/70">{tagline}</p>
          <p className="mt-2 font-sans text-meta text-white/50">{t('madeIn')}</p>
          {footerSocials.length ? (
            <div className="mt-5">
              <h2 className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-white/60">
                {t('followUs')}
              </h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {footerSocials.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      rel="me noopener"
                      target="_blank"
                      className="grid h-9 w-9 place-items-center border border-white/15 text-white/80 hover:border-accent hover:bg-accent hover:text-white"
                      aria-label={s.label ?? s.platform}
                    >
                      <SocialIcon platform={s.platform} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="mt-6 max-w-sm">
            <h2 className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-white/60">
              {t('newsletter')}
            </h2>
            <p className="mt-1 font-sans text-sm text-white/80">
              {t('newsletterFooter', { name: newsletterName })}
            </p>
            <div className="mt-2">
              <NewsletterForm source="footer" compact />
            </div>
          </div>
        </div>

        <Column title={t('sections')} items={menus.sections} locale={locale} />
        <Column title={t('publication')} items={menus.publication} locale={locale} />
        <Column title={t('participate')} items={menus.participate} locale={locale} />
        <Column
          title={t('legal')}
          items={menus.legal}
          locale={locale}
          extra={
            <li>
              <a href="/feed.xml" className="hover:text-white hover:underline">
                RSS
              </a>
            </li>
          }
        />
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-4 font-sans text-meta text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            {t('copyright', { year, name })} {t('publishedBy', { owner })}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            <li>
              <Link href="/about/ownership" className="hover:text-white hover:underline">
                {t('ownership')}
              </Link>
            </li>
            <li>
              <a href="#main" className="hover:text-white hover:underline">
                {t('backToTop')}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
