import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale, MenuItem, SiteSettings } from '@/lib/content/types';
import { formatDate } from '@/lib/utils';
import { LanguageSwitch } from './language-switch';
import { MobileMenu } from './mobile-menu';
import { SearchForm } from './search-form';
import { Wordmark } from './wordmark';

export async function SiteHeader({ settings, menu }: { settings: SiteSettings; menu: MenuItem[] }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('site');
  const name = locale === 'ar' ? settings.nameAr : settings.name;
  const tagline = locale === 'ar' ? settings.taglineAr : settings.tagline;
  const today = formatDate(new Date(), locale, 'masthead');

  return (
    <header className="bg-paper">
      {/* Top bar: date, edition, utilities */}
      <div className="container-site flex items-center justify-between gap-4 border-b border-rule py-2 font-sans text-meta text-muted">
        <div className="flex items-center gap-3">
          <time dateTime={new Date().toISOString().slice(0, 10)}>{today}</time>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline">{locale === 'ar' ? 'طبعة الدوحة' : settings.edition}</span>
        </div>
        <div className="flex items-center gap-4">
          <LanguageSwitch />
          <Link href="/newsletter" className="hidden text-ink hover:text-accent sm:inline">
            {t('newsletter')}
          </Link>
          <Link
            href="/newsletter"
            className="bg-ink px-3 py-1 font-semibold text-paper hover:bg-accent"
          >
            {t('subscribe')}
          </Link>
        </div>
      </div>

      {/* Masthead */}
      <div className="container-site py-6 text-center md:py-8">
        <Link href="/" className="inline-block" aria-label={name}>
          <Wordmark locale={locale} name={name} />
        </Link>
        <p className="mt-2 font-serif text-base italic text-muted">{tagline}</p>
      </div>

      {/* Navigation */}
      <nav aria-label={t('sections')} className="border-y border-ink">
        <div className="container-site flex items-center gap-2">
          <MobileMenu items={menu} label={t('menu')} close={t('close')} />
          <ul className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-x-4 gap-y-0 py-1.5 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.06em] md:flex xl:gap-x-5 xl:text-[0.8125rem] xl:tracking-kicker">
            {menu.map((item) => (
              <li key={item.href} className="shrink-0">
                <Link href={item.href} className="headline-link inline-block whitespace-nowrap py-1.5">
                  {locale === 'ar' ? item.labelAr || item.label : item.label}
                </Link>
              </li>
            ))}
          </ul>
          <SearchForm placeholder={t('searchPlaceholder')} label={t('search')} />
        </div>
      </nav>
    </header>
  );
}
