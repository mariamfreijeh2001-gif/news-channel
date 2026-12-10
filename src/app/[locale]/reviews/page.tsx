import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { formatDate } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { itemListLd, graph } from '@/lib/seo/jsonld';
import { JsonLd } from '@/components/ui/json-ld';
import { SectionHeading } from '@/components/editorial/section-heading';
import { ReviewCard } from '@/components/editorial/review-card';

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'reviews' });
  return pageMetadata({ title: t('title'), description: t('intro'), path: '/reviews', locale: locale as Locale });
}

export default async function ReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations('reviews');
  const repo = await getRepository();
  const [editorial, testimonials] = await Promise.all([repo.listArticles({ locale: l, kind: 'review', pageSize: 12 }), repo.listReviews({ limit: 60 })]);
  const kinds = Array.from(new Set(testimonials.map((r) => r.kind)));
  return (
    <>
      <JsonLd data={graph(itemListLd(editorial.items, l, t('title')))} />
      <header className="border-b-2 border-ink py-8">
        <p className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">{t('title')}</p>
        <h1 className="mt-2 font-sans text-headline font-extrabold tracking-tight">{t('editorialTitle')}</h1>
        <p className="mt-3 max-w-2xl font-serif text-dek text-ink-soft">{t('intro')}</p>
      </header>

      {/* Editorial product reviews */}
      <section className="mt-8" aria-labelledby="editorial-reviews">
        <h2 id="editorial-reviews" className="sr-only">
          {t('editorialTitle')}
        </h2>
        {editorial.items.length ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {editorial.items.map((a, i) => (
              <ReviewCard key={a.id} article={a} priority={i < 3} />
            ))}
          </div>
        ) : (
          <p className="py-10 font-serif text-dek text-muted">{t('editorialEmpty')}</p>
        )}
      </section>

      {/* Testimonials and letters, submitted by readers and customers */}
      <section className="mt-16" aria-labelledby="testimonials">
        <div className="border-t-2 border-ink pt-4">
          <h2 id="testimonials" className="font-sans text-lead font-extrabold tracking-tight">
            {t('testimonialsTitle')}
          </h2>
          <p className="mt-2 max-w-2xl font-serif text-base text-ink-soft">{t('testimonialsIntro')}</p>
          <Link href="/reviews/submit" className="mt-4 inline-block bg-ink px-4 py-2 font-sans text-sm font-semibold text-paper hover:bg-accent">
            {t('submitTitle')}
          </Link>
        </div>
        {!testimonials.length ? <p className="py-10 font-serif text-dek text-muted">{t('empty')}</p> : null}
        {kinds.map((kind) => (
          <div key={kind} className="mt-10">
            <SectionHeading title={t(`kinds.${kind}`)} as="h3" />
            <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              {testimonials
                .filter((r) => r.kind === kind)
                .map((r) => (
                  <article key={r.id} className="border-b border-rule py-4">
                    {r.headline ? <h4 className="font-sans text-base font-bold leading-snug">{r.headline}</h4> : null}
                    <p className="mt-2 font-serif text-base text-ink-soft">“{r.body}”</p>
                    {r.rating ? (
                      <p className="mt-2 font-sans text-meta text-accent" aria-label={`${r.rating} of 5`}>
                        {'★'.repeat(r.rating)}
                        {'☆'.repeat(5 - r.rating)}
                      </p>
                    ) : null}
                    <footer className="mt-3 font-sans text-meta text-muted">
                      <span className="font-semibold text-ink">{r.authorName}</span>
                      {r.authorTitle ? <>, {r.authorTitle}</> : null}
                      {r.authorOrganization ? <>, {r.authorOrganization}</> : null}
                      {r.companySlug ? (
                        <>
                          {' '}
                          ·{' '}
                          <Link href={`/companies/${r.companySlug}`} className="hover:text-accent">
                            {r.companyName}
                          </Link>
                        </>
                      ) : null}{' '}
                      · {formatDate(r.publishedAt, l, 'short')}
                      {r.externalUrl ? (
                        <>
                          {' '}
                          ·{' '}
                          <a href={r.externalUrl} rel="noopener nofollow" target="_blank" className="underline">
                            {r.externalOutlet ?? 'Source'}
                          </a>
                        </>
                      ) : null}
                      {r.isVerified ? <span className="ms-2 border border-success px-1 text-[0.7rem] uppercase tracking-kicker text-success">{t('verified')}</span> : null}
                    </footer>
                  </article>
                ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
