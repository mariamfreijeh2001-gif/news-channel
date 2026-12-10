import type { Metadata } from 'next';
import type { Article, Locale, SiteSettings } from '@/lib/content/types';
import { absoluteUrl, articlePath, localePath, truncate } from '@/lib/utils';

export function alternates(path: string, translations?: { locale: Locale; path: string }[]) {
  const languages: Record<string, string> = {
    en: absoluteUrl(path, 'en'),
    ar: absoluteUrl(path, 'ar'),
    'x-default': absoluteUrl(path, 'en'),
  };
  if (translations) {
    for (const t of translations) languages[t.locale] = absoluteUrl(t.path, t.locale);
  }
  return languages;
}

export function baseMetadata(settings: SiteSettings, locale: Locale): Metadata {
  const name = locale === 'ar' ? settings.nameAr : settings.name;
  const description = locale === 'ar' ? settings.descriptionAr : settings.description;
  return {
    metadataBase: new URL(absoluteUrl('/')),
    title: { default: name, template: `%s | ${name}` },
    description,
    applicationName: name,
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/images/brand/favicon.svg', type: 'image/svg+xml' },
        { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
    },
    openGraph: {
      type: 'website',
      siteName: name,
      locale: locale === 'ar' ? 'ar_QA' : 'en_GB',
      alternateLocale: locale === 'ar' ? ['en_GB'] : ['ar_QA'],
      images: settings.defaultOgImage ? [{ url: settings.defaultOgImage, width: 1200, height: 630 }] : undefined,
    },
    twitter: { card: 'summary_large_image' },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
    alternates: {
      types: {
        'application/rss+xml': [{ url: absoluteUrl('/feed.xml', locale), title: `${name} RSS` }],
      },
    },
  };
}

export function pageMetadata(opts: {
  title: string;
  description?: string | null;
  path: string;
  locale: Locale;
  image?: string | null;
  noindex?: boolean;
  type?: 'website' | 'article' | 'profile';
}): Metadata {
  const url = absoluteUrl(opts.path, opts.locale);
  return {
    title: opts.title,
    description: opts.description ?? undefined,
    alternates: { canonical: url, languages: alternates(opts.path) },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: opts.type ?? 'website',
      url,
      title: opts.title,
      description: opts.description ?? undefined,
      images: opts.image ? [{ url: opts.image }] : undefined,
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description ?? undefined },
  };
}

export function articleMetadata(article: Article, settings: SiteSettings): Metadata {
  const path = articlePath(article);
  const url = article.canonicalUrl ?? absoluteUrl(path, article.locale);
  const title = article.seoTitle ?? truncate(article.title, 70);
  const description = article.seoDescription ?? article.excerpt ?? article.subtitle ?? undefined;
  const ogImage = `${localePath(path, article.locale)}/opengraph-image`;
  const languages: Record<string, string> = { [article.locale]: absoluteUrl(path, article.locale) };
  for (const t of article.translations) languages[t.locale] = absoluteUrl(`/${article.category?.slug ?? 'news'}/${t.slug}`, t.locale);
  languages['x-default'] = languages.en ?? languages[article.locale]!;
  return {
    title,
    description,
    authors: article.authors.map((a) => ({ name: a.name, url: absoluteUrl(`/authors/${a.slug}`, article.locale) })),
    alternates: { canonical: url, languages },
    robots: article.noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      siteName: article.locale === 'ar' ? settings.nameAr : settings.name,
      locale: article.locale === 'ar' ? 'ar_QA' : 'en_GB',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category?.name,
      tags: article.tags.map((t) => t.name),
      authors: article.authors.map((a) => absoluteUrl(`/authors/${a.slug}`, article.locale)),
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.cover?.alt ?? article.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
    other: { 'article:opinion': article.kind === 'opinion' ? 'true' : 'false' },
  };
}
