import { getLocale, getTranslations } from 'next-intl/server';
import { Search } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale, MenuItem, SiteSettings } from '@/lib/content/types';
import { formatDate } from '@/lib/utils';
import { LanguageSwitch } from './language-switch';
import { MobileMenu } from './mobile-menu';
import { NavLinks } from './nav-links';
import { SearchForm } from './search-form';
import { Ticker } from './ticker';
import { Wordmark } from './wordmark';

/**
 * Site header in three rows: a dark utility bar (date, edition, trending
 * ticker, language, newsletter, subscribe), the white brand row (logo and
 * search) and the sticky section navigation.
 */
export async function SiteHeader({
  settings,
  menu,
  latest = [],
}: {
  settings: SiteSettings;
  menu: MenuItem[];
  latest?: ArticleSummary[];
}) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('site');
  const name = locale === 'ar' ? settings.nameAr : settings.name;
  const tagline = locale === 'ar' ? settings.taglineAr : settings.tagline;
  const now = new Date();
  const today = formatDate(now, locale, 'masthead');
  const edition = locale === 'ar' ? t('edition') : settings.edition;

  return (
    <>
      <header className="bg-paper">
        {/* Row 1: utility bar */}
        <div className="on-dark bg-header text-white">
          <div className="container-site flex h-9 items-center gap-4 font-sans text-xs">
            <div className="flex flex-none items-center gap-2 text-white/75">
              <time dateTime={now.toISOString().slice(0, 10)} className="whitespace-nowrap">
                {today}
              </time>
              <span className="hidden text-white/30 lg:inline" aria-hidden="true">
                |
              </span>
              <span className="hidden whitespace-nowrap lg:inline">{edition}</span>
            </div>
            <div className="hidden min-w-0 flex-1 md:flex">
              <Ticker items={latest} label={t('trending')} />
            </div>
            <div className="ms-auto flex flex-none items-center gap-3 sm:gap-4">
              <LanguageSwitch className="text-xs text-white hover:text-accent-soft" />
              <Link
                href="/newsletter"
                className="hidden font-medium text-white/80 hover:text-white sm:inline"
              >
                {t('newsletter')}
              </Link>
              <Link
                href="/newsletter"
                className="bg-accent px-2.5 py-1 font-bold text-white hover:bg-accent-deep"
              >
                {t('subscribe')}
              </Link>
            </div>
          </div>
        </div>

        {/* Row 2: brand */}
        <div className="container-site flex items-center justify-between gap-6 py-3 md:py-4">
          <div className="min-w-0">
            <Link href="/" className="inline-block" aria-label={name}>
              <Wordmark locale={locale} name={name} />
            </Link>
            <p className="mt-1 hidden font-sans text-meta text-muted lg:block">{tagline}</p>
          </div>
          <div className="hidden md:block">
            <SearchForm placeholder={t('searchPlaceholder')} label={t('search')} />
          </div>
        </div>
      </header>

      {/* Row 3: sticky section navigation. Kept outside <header> because a
          sticky element only sticks within its parent's box. */}
      <nav
        aria-label={t('sections')}
        className="sticky top-0 z-40 border-y border-rule-strong bg-paper"
      >
        <div className="container-site flex items-center gap-3">
          <MobileMenu
            items={menu}
            label={t('menu')}
            close={t('close')}
            searchPlaceholder={t('searchPlaceholder')}
            searchLabel={t('search')}
            subscribe={t('subscribe')}
            newsletter={t('newsletter')}
          />
          <NavLinks items={menu} />
          <Link
            href="/search"
            className="-me-2 flex-none p-2 text-ink hover:text-accent md:hidden"
            aria-label={t('search')}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </>
  );
}
