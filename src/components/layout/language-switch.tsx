'use client';
import { useLocale } from 'next-intl';
import { usePathname, Link } from '@/i18n/navigation';

export function LanguageSwitch({ hrefOverride }: { hrefOverride?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const target = locale === 'ar' ? 'en' : 'ar';
  return (
    <Link
      href={hrefOverride ?? pathname}
      locale={target}
      hrefLang={target}
      lang={target}
      className="font-sans text-meta font-semibold text-ink hover:text-accent"
      style={{ fontFamily: target === 'ar' ? 'var(--font-arabic-sans)' : 'var(--font-sans)' }}
    >
      {target === 'ar' ? 'العربية' : 'English'}
    </Link>
  );
}
