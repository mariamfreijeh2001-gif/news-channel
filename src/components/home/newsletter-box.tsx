import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale, SiteSettings } from '@/lib/content/types';
import { NewsletterForm } from '@/components/forms/newsletter-form';

/** Sidebar newsletter signup with a dark header band. */
export function NewsletterBox({ settings, source = 'homepage' }: { settings: SiteSettings; source?: string }) {
  const t = useTranslations('home');
  const ts = useTranslations('site');
  const locale = useLocale() as Locale;
  return (
    <section aria-label={t('newsletterTitle')} className="border border-rule">
      <div className="bg-header px-4 py-3 text-white">
        <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-white/70">{ts('newsletter')}</p>
        <h2 className="mt-0.5 font-sans text-lg font-extrabold leading-tight tracking-tight">{locale === 'ar' ? settings.newsletterNameAr : settings.newsletterName}</h2>
      </div>
      <div className="bg-paper-deep px-4 py-4">
        <p className="font-serif text-[0.9375rem] leading-snug text-ink-soft">{t('newsletterBody')}</p>
        <div className="mt-3">
          <NewsletterForm source={source} compact />
        </div>
        <p className="mt-2 font-sans text-xs text-muted">
          {settings.newsletterCadence} ·{' '}
          <Link href="/newsletter" className="underline hover:text-accent">
            {t('viewAll')}
          </Link>
        </p>
      </div>
    </section>
  );
}
