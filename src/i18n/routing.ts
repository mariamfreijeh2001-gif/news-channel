import { defineRouting } from 'next-intl/routing';

export const locales = ['en', 'ar'] as const;
export type AppLocale = (typeof locales)[number];
export const defaultLocale: AppLocale = 'en';

export const routing = defineRouting({
  locales,
  defaultLocale,
  // English lives at the root (washingtontoday.net/technology/...), Arabic
  // under /ar. hreflang + x-default are emitted by the metadata helpers.
  localePrefix: 'as-needed',
  localeDetection: false,
});

export function isLocale(value: string | undefined): value is AppLocale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function dirFor(locale: string): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
