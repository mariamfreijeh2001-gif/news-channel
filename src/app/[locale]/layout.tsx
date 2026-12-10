import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing, dirFor } from '@/i18n/routing';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { baseMetadata } from '@/lib/seo/metadata';
import { graph, organizationLd, websiteLd } from '@/lib/seo/jsonld';
import { JsonLd } from '@/components/ui/json-ld';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { Analytics } from '@/components/layout/analytics';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/noto-naskh-arabic';
import '@fontsource-variable/noto-kufi-arabic';
import '@/styles/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const repo = await getRepository();
  return baseMetadata(await repo.getSettings(), locale as Locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const repo = await getRepository();
  const [settings, primary, footerPublication, footerParticipate, footerLegal, socials, latest] =
    await Promise.all([
      repo.getSettings(),
      repo.getMenu('primary'),
      repo.getMenu('footer_publication'),
      repo.getMenu('footer_participate'),
      repo.getMenu('footer_legal'),
      repo.getSocialAccounts(),
      repo.listArticles({ locale: locale as Locale, pageSize: 6 }),
    ]);
  const t = await getTranslations({ locale, namespace: 'site' });

  return (
    <html lang={locale} dir={dirFor(locale)}>
      <body className="bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          {t('skipToContent')}
        </a>
        <NextIntlClientProvider>
          <JsonLd
            data={graph(
              organizationLd(
                settings,
                locale as Locale,
                socials.map((s) => s.url),
              ),
              websiteLd(settings, locale as Locale),
            )}
          />
          <SiteHeader settings={settings} menu={primary} latest={latest.items} />
          <main id="main" className="container-site pb-12">
            {children}
          </main>
          <SiteFooter
            settings={settings}
            socials={socials}
            menus={{
              publication: footerPublication,
              participate: footerParticipate,
              legal: footerLegal,
              sections: primary,
            }}
          />
          <Analytics
            measurementId={settings.gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
