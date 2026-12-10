import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { CompanyRow } from '@/components/editorial/company-row';
import { ReviewQuote } from '@/components/editorial/review-quote';
import { SocialEmbed } from '@/components/editorial/social-embed';
import { ViewBeacon } from '@/components/editorial/view-beacon';
import { JsonLd } from '@/components/ui/json-ld';
import { graph, itemListLd } from '@/lib/seo/jsonld';
import { alternates } from '@/lib/seo/metadata';
import { absoluteUrl } from '@/lib/utils';
import type { Metadata } from 'next';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  return {
    alternates: { canonical: absoluteUrl('/', l), languages: alternates('/') },
    openGraph: { url: absoluteUrl('/', l) },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations('home');
  const repo = await getRepository();
  const [home, settings] = await Promise.all([repo.getHome(l), repo.getSettings()]);
  const trending = home.trending.filter((a) => a.disclosure !== 'owned').slice(0, 5);

  return (
    <>
      <ViewBeacon path="/" locale={locale} />
      <JsonLd data={graph(itemListLd([...(home.lead ? [home.lead] : []), ...home.secondary], l, t('leadStories')))} />

      {/* 1. Lead package */}
      {home.lead ? (
        <section aria-label={t('leadStories')} className="pt-6 md:pt-8">
          <ArticleCard article={home.lead} variant="lead" priority />
        </section>
      ) : null}

      {/* 2. Secondary stories + latest river */}
      <section className="mt-10 grid gap-8 border-t border-rule pt-6 lg:grid-cols-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-2">
          {home.secondary.map((a, i) => (
            <ArticleCard key={a.id} article={a} variant="standard" priority={i < 2} />
          ))}
        </div>
        <aside className="lg:col-span-4 lg:border-s lg:border-rule lg:ps-8">
          <SectionHeading title={t('latestNews')} href="/latest" />
          <div className="divide-y divide-rule">
            {home.latest.slice(0, 6).map((a) => (
              <ArticleCard key={a.id} article={a} variant="compact" />
            ))}
          </div>
          {trending.length ? (
            <div className="mt-8">
              <SectionHeading title={t('trending')} note={t('trendingNote')} />
              <div className="divide-y divide-rule">
                {trending.map((a, i) => (
                  <ArticleCard key={a.id} article={a} variant="numbered" index={i} />
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </section>

      {/* 3. Editor's picks */}
      {home.editorsPicks.length ? (
        <section className="mt-12">
          <SectionHeading title={t('editorsPicks')} />
          <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-rule">
            {home.editorsPicks.slice(0, 5).map((a) => (
              <ArticleCard key={a.id} article={a} variant="text" className="lg:px-4 first:lg:ps-0" />
            ))}
          </div>
        </section>
      ) : null}

      {/* 4. Section bands, alternating layouts so no two look the same */}
      {home.sections.map((s, idx) => {
        const name = pick(l, s.category, 'name') || s.category.name;
        const [first, ...rest] = s.articles;
        if (!first) return null;
        const layout = idx % 3;
        return (
          <section key={s.category.slug} className={idx % 2 === 1 ? '-mx-5 mt-12 bg-paper-deep/60 px-5 py-8 md:-mx-8 md:px-8' : 'mt-12'}>
            <SectionHeading title={name} href={`/${s.category.slug}`} action={t('viewAll')} note={pick(l, s.category, 'description') || undefined} />
            {layout === 0 ? (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ArticleCard article={first} variant="standard" />
                </div>
                <div className="divide-y divide-rule lg:col-span-5">
                  {rest.slice(0, 3).map((a) => (
                    <ArticleCard key={a.id} article={a} variant="horizontal" hideCategory />
                  ))}
                </div>
              </div>
            ) : layout === 1 ? (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {s.articles.slice(0, 4).map((a) => (
                  <ArticleCard key={a.id} article={a} variant="standard" hideCategory />
                ))}
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="divide-y divide-rule lg:col-span-5 lg:order-2">
                  {rest.slice(0, 3).map((a) => (
                    <ArticleCard key={a.id} article={a} variant="text" hideCategory />
                  ))}
                </div>
                <div className="lg:col-span-7 lg:order-1">
                  <ArticleCard article={first} variant="standard" />
                </div>
              </div>
            )}
          </section>
        );
      })}

      {/* 5. Interviews & opinion */}
      {home.interviews.length || home.opinions.length ? (
        <section className="mt-12 grid gap-10 lg:grid-cols-12">
          {home.interviews.length ? (
            <div className="lg:col-span-7">
              <SectionHeading title={t('interviews')} href="/interviews" action={t('viewAll')} />
              <div className="grid gap-6 sm:grid-cols-2">
                {home.interviews.slice(0, 2).map((a) => (
                  <ArticleCard key={a.id} article={a} variant="standard" />
                ))}
              </div>
            </div>
          ) : null}
          {home.opinions.length ? (
            <div className={home.interviews.length ? 'lg:col-span-5 lg:border-s lg:border-rule lg:ps-8' : 'lg:col-span-12'}>
              <SectionHeading title={t('opinion')} href="/opinion" action={t('viewAll')} />
              <div className="divide-y divide-rule">
                {home.opinions.slice(0, 3).map((a) => (
                  <ArticleCard key={a.id} article={a} variant="portrait" />
                ))}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* 6. Companies & products directory (disclosed) */}
      {home.companies.length ? (
        <section className="mt-12 border-t-2 border-ink pt-2">
          <SectionHeading title={t('companies')} href="/companies" action={t('viewAll')} note={t('companiesIntro')} className="border-t-0 pt-0" />
          <div className="divide-y divide-rule">
            {home.companies.map((c) => (
              <CompanyRow key={c.slug} company={c} />
            ))}
          </div>
        </section>
      ) : null}

      {/* 7. Customer stories + letters */}
      {home.customerStories.length || home.reviews.length ? (
        <section className="mt-12 grid gap-10 lg:grid-cols-12">
          {home.customerStories.length ? (
            <div className="lg:col-span-7">
              <SectionHeading title={t('customerStories')} href="/reviews" action={t('viewAll')} />
              <div className="grid gap-6 sm:grid-cols-2">
                {home.customerStories.slice(0, 2).map((a) => (
                  <ArticleCard key={a.id} article={a} variant="standard" />
                ))}
              </div>
            </div>
          ) : null}
          {home.reviews.length ? (
            <div className="lg:col-span-5">
              <SectionHeading title={t('reviewsHeading')} href="/reviews" action={t('viewAll')} />
              <div className="divide-y divide-rule">
                {home.reviews.map((r) => (
                  <ReviewQuote key={r.id} review={r} />
                ))}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* 8. Social highlights */}
      {home.socialPosts.length ? (
        <section className="mt-12">
          <SectionHeading title={t('social')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.socialPosts.map((p) => (
              <SocialEmbed key={p.id} post={p} />
            ))}
          </div>
        </section>
      ) : null}

      {/* 9. Newsletter */}
      <section className="mt-14 border-y-2 border-ink py-8 md:py-10">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">{t('newsletterTitle')}</p>
            <h2 className="mt-2 font-serif text-lead font-medium">{l === 'ar' ? settings.newsletterNameAr : settings.newsletterName}</h2>
            <p className="mt-2 font-serif text-dek text-ink-soft">{t('newsletterBody')}</p>
            <p className="mt-1 font-sans text-meta text-muted">
              {settings.newsletterCadence} ·{' '}
              <Link href="/newsletter" className="underline hover:text-accent">
                {t('viewAll')}
              </Link>
            </p>
          </div>
          <div className="md:col-span-5">
            <NewsletterForm source="homepage" />
          </div>
        </div>
      </section>
    </>
  );
}
