import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale, MenuItem, SiteSettings, SocialAccount } from '@/lib/content/types';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { SocialIcon } from '@/components/ui/social-icon';
import { Wordmark } from './wordmark';

export async function SiteFooter({
  settings,
  menus,
  socials,
}: {
  settings: SiteSettings;
  menus: { publication: MenuItem[]; participate: MenuItem[]; legal: MenuItem[]; sections: MenuItem[] };
  socials: SocialAccount[];
}) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('site');
  const th = await getTranslations('home');
  const name = locale === 'ar' ? settings.nameAr : settings.name;
  const label = (item: MenuItem) => (locale === 'ar' ? item.labelAr || item.label : item.label);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t-2 border-ink bg-paper">
      <div className="container-site grid gap-10 py-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Wordmark locale={locale} name={name} size="sm" />
          <p className="mt-3 max-w-sm font-serif text-base text-ink-soft">{locale === 'ar' ? settings.descriptionAr : settings.description}</p>
          <p className="mt-3 font-sans text-meta text-muted">{t('madeIn')}</p>
          {socials.filter((s) => s.showInFooter).length ? (
            <ul className="mt-4 flex gap-3">
              {socials
                .filter((s) => s.showInFooter)
                .map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="me noopener" target="_blank" className="text-ink hover:text-accent" aria-label={s.label ?? s.platform}>
                      <SocialIcon platform={s.platform} className="h-5 w-5" />
                    </a>
                  </li>
                ))}
            </ul>
          ) : null}
        </div>
        <div className="md:col-span-2">
          <h2 className="font-sans text-kicker font-semibold uppercase tracking-kicker text-muted">{t('sections')}</h2>
          <ul className="mt-3 space-y-1.5 font-sans text-sm">
            {menus.sections.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-accent">
                  {label(i)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-sans text-kicker font-semibold uppercase tracking-kicker text-muted">{t('about')}</h2>
          <ul className="mt-3 space-y-1.5 font-sans text-sm">
            {menus.publication.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-accent">
                  {label(i)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/companies" className="hover:text-accent">
                {t('companiesDirectory')}
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-accent">
                {t('reviews')}
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <h2 className="font-sans text-kicker font-semibold uppercase tracking-kicker text-muted">{th('newsletterTitle')}</h2>
          <p className="mt-2 font-serif text-base">{th('newsletterBody')}</p>
          <div className="mt-3">
            <NewsletterForm source="footer" compact />
          </div>
          <ul className="mt-6 space-y-1.5 font-sans text-sm">
            {menus.participate.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-accent">
                  {label(i)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-rule">
        <div className="container-site flex flex-col gap-2 py-4 font-sans text-meta text-muted md:flex-row md:items-center md:justify-between">
          <p>
            {t('copyright', { year, name })} {locale === 'ar' ? `ينشرها ${settings.ownerNameAr}.` : `Published by ${settings.ownerName}.`}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {menus.legal.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-accent">
                  {label(i)}
                </Link>
              </li>
            ))}
            <li>
              <a href="/feed.xml" className="hover:text-accent">
                RSS
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
