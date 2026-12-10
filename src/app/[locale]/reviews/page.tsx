import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { formatDate } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { SectionHeading } from '@/components/editorial/section-heading';
import { ArticleCard } from '@/components/editorial/article-card';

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
  const [reviews, stories] = await Promise.all([repo.listReviews({ limit: 60 }), repo.listArticles({ locale: l, kind: ['customer_story', 'interview'], pageSize: 6 })]);
  const kinds = Array.from(new Set(reviews.map((r) => r.kind)));
  return (
    <>
      <header className="border-b border-ink py-8">
        <h1 className="font-serif text-headline font-medium">{t('title')}</h1>
        <p className="mt-3 max-w-2xl font-serif text-dek text-ink-soft">{t('intro')}</p>
        <Link href="/reviews/submit" className="mt-4 inline-block bg-ink px-4 py-2 font-sans text-sm font-semibold text-paper hover:bg-accent">
          {t('submitTitle')}
        </Link>
      </header>
      {!reviews.length ? <p className="py-12 font-serif text-dek text-muted">{t('empty')}</p> : null}
      {kinds.map((kind) => (
        <section key={kind} className="mt-10">
          <SectionHeading title={t(`kinds.${kind}`)} />
          <div className="grid gap-8 md:grid-cols-2">
            {reviews
              .filter((r) => r.kind === kind)
              .map((r) => (
                <article key={r.id} className="border-t border-rule pt-4">
                  {r.headline ? <h3 className="font-serif text-card font-medium">{r.headline}</h3> : null}
                  <p className="mt-2 font-serif text-base italic">“{r.body}”</p>
                  {r.rating ? <p className="mt-2 font-sans text-meta text-accent" aria-label={`${r.rating} of 5`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p> : null}
                  <footer className="mt-3 font-sans text-meta text-muted">
                    <span className="font-semibold text-ink">{r.authorName}</span>
                    {r.authorTitle ? <>, {r.authorTitle}</> : null}
                    {r.authorOrganization ? <>, {r.authorOrganization}</> : null}
                    {r.companySlug ? (
                      <>
                        {' '}· <Link href={`/companies/${r.companySlug}`} className="hover:text-accent">{r.companyName}</Link>
                      </>
                    ) : null}
                    {' '}· {formatDate(r.publishedAt, l, 'short')}
                    {r.externalUrl ? (
                      <>
                        {' '}· <a href={r.externalUrl} rel="noopener nofollow" target="_blank" className="underline">{r.externalOutlet ?? 'Source'}</a>
                      </>
                    ) : null}
                    {r.isVerified ? <span className="ms-2 border border-success px-1 text-[0.7rem] uppercase tracking-kicker text-success">{t('verified')}</span> : null}
                  </footer>
                </article>
              ))}
          </div>
        </section>
      ))}
      {stories.items.length ? (
        <section className="mt-12">
          <SectionHeading title={l === 'ar' ? 'قصص العملاء والمقابلات' : 'Customer stories and interviews'} />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {stories.items.map((a) => (
              <ArticleCard key={a.id} article={a} variant="standard" />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
