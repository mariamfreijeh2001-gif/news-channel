import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Locale } from '@/lib/content/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

/** Absolute URL for a locale-aware path. English has no prefix. */
export function absoluteUrl(path: string, locale?: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const prefixed = locale && locale !== 'en' ? `/${locale}${clean === '/' ? '' : clean}` : clean;
  return `${SITE_URL}${prefixed}`;
}

export function localePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === 'en' ? clean : `/${locale}${clean === '/' ? '' : clean}`;
}

export function articlePath(a: { slug: string; category?: { slug: string } | null }): string {
  return `/${a.category?.slug ?? 'news'}/${a.slug}`;
}

const dateFormatters = new Map<string, Intl.DateTimeFormat>();
function formatter(locale: Locale, options: Intl.DateTimeFormatOptions) {
  const key = `${locale}:${JSON.stringify(options)}`;
  let f = dateFormatters.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-QA' : 'en-GB', { timeZone: 'Asia/Qatar', ...options });
    dateFormatters.set(key, f);
  }
  return f;
}

export function formatDate(iso: string | Date, locale: Locale, style: 'long' | 'short' | 'time' | 'masthead' = 'long') {
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  switch (style) {
    case 'short':
      return formatter(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
    case 'time':
      return formatter(locale, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(d);
    case 'masthead':
      return formatter(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    default:
      return formatter(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }
}

export function pick(locale: Locale, obj: object, base: string): string {
  const rec = obj as Record<string, unknown>;
  const ar = rec[`${base}Ar`];
  const en = rec[base];
  if (locale === 'ar' && typeof ar === 'string' && ar) return ar;
  return typeof en === 'string' ? en : '';
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max - 20))}…`;
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function slugify(input: string): string {
  const hasArabic = /[؀-ۿ]/.test(input);
  const base = hasArabic ? input : input.normalize('NFKD').replace(/[̀-ͯ]/g, '');
  return base
    .toLowerCase()
    .replace(hasArabic ? /[^a-z0-9؀-ۿ]+/g : /[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function readingTimeLabel(minutes: number, locale: Locale): string {
  return locale === 'ar' ? `${minutes} دقائق قراءة` : `${minutes} min read`;
}
