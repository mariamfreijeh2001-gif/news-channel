'use client';
import { useLocale } from 'next-intl';
import { usePathname, Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export function LanguageSwitch({
  hrefOverride,
  className,
}: {
  hrefOverride?: string;
  className?: string;
}) {
  const locale = useLocale();
  const pathname = usePathname();
  const target = locale === 'ar' ? 'en' : 'ar';
  return (
    <Link
      href={hrefOverride ?? pathname}
      locale={target}
      hrefLang={target}
      lang={target}
      dir={target === 'ar' ? 'rtl' : 'ltr'}
      className={cn('font-sans text-meta font-semibold text-ink hover:text-accent', className)}
      style={{ fontFamily: target === 'ar' ? 'var(--font-arabic-sans)' : 'var(--font-sans)' }}
    >
      {target === 'ar' ? 'العربية' : 'English'}
    </Link>
  );
}
