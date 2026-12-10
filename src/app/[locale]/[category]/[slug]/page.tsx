import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { absoluteUrl, articlePath, formatDate, initial, pick } from '@/lib/utils';
import { articleMetadata } from '@/lib/seo/metadata';
import { articleLd, breadcrumbLd, graph, reviewLd } from '@/lib/seo/jsonld';
import { ArticleCard } from '@/components/editorial/article-card';
import { Byline } from '@/components/editorial/byline';
import { CoverImage } from '@/components/ui/cover-image';
import { DisclosureBox } from '@/components/editorial/disclosure-box';
import { KeyFacts } from '@/components/editorial/key-facts';
import { ReviewScore } from '@/components/editorial/review-score';
import { SampleNotice } from '@/components/editorial/sample-notice';
import { SourcesList } from '@/components/editorial/sources-list';
import { AuthorCard } from '@/components/editorial/author-card';
import { ShareBar } from '@/components/editorial/share-bar';
import { ReadingProgress } from '@/components/editorial/reading-progress';
import { ViewBeacon } from '@/components/editorial/view-beacon';
import { SectionHeading } from '@/components/editorial/section-heading';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { TagList } from '@/components/ui/tag-list';
import { JsonLd } from '@/components/ui/json-ld';

export const revalidate = 300;

type Props = { params: Promise<{ locale: string; category: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const repo = await getRepository();
  const article = await repo.getArticle(locale as Locale, slug);
  if (!article) return {};
  return articleMetadata(article, await repo.getSettings());
}

const chip = 'inline-block px-2 py-0.5 font-sans text-kicker font-semibold uppercase tracking-kicker';

export default async function ArticlePage({ params }: Props) {
  const { locale, category, slug } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const [article, settings] = await Promise.all([repo.getArticle(l, slug), repo.getSettings()]);
  if (!article) notFound();
  // Canonical path is /{category}/{slug}; any other section prefix redirects.
  if (article.category && article.category.slug !== category) permanentRedirect(`${l === 'ar' ? '/ar' : ''}${articlePath(article)}`);
  const t = await getTranslations('article');
  const ts = await getTranslations('site');
  const siteName = l === 'ar' ? settings.nameAr : settings.name;
  const url = absoluteUrl(articlePath(article), l);
  const primaryAuthor = article.authors[0];
  const authorFull = primaryAuthor ? await repo.getAuthor(primaryAuthor.slug) : null;
  const translation = article.translations[0];
  const isArtwork = article.cover?.url.endsWith('.svg');
  const isReview = article.kind === 'review';
  const updated = article.updatedAt && new Date(article.updatedAt).getTime() - new Date(article.publishedAt).getTime() > 60 * 60 * 1000;
  const categoryName = article.category ? pick(l, article.category, 'name') || article.category.name : null;
  const kindLabel =
    article.kind === 'opinion' ? (l === 'ar' ? 'رأي' : 'Opinion') : article.kind === 'interview' ? (l === 'ar' ? 'مقابلة' : 'Interview') : isReview ? t('reviewKicker') : null;

  return (
    <>
      <ReadingProgress />
      <ViewBeacon articleId={article.id} path={articlePath(article)} locale={locale} />
      <JsonLd
        data={graph(
          articleLd(article, settings),
          reviewLd(article, settings),
          breadcrumbLd(
            [
              { name: 'Home', path: '/' },
              ...(article.category ? [{ name: categoryName || article.category.name, path: `/${article.category.slug}` }] : []),
              { name: article.title, path: articlePath(article) },
            ],
            l,
          ),
        )}
      />

      <article className="pt-6">
        {/* Headline block */}
        <header className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            {article.category ? (
              <Link href={`/${article.category.slug}`} className={`${chip} bg-accent text-paper hover:bg-accent-deep`}>
                {categoryName}
              </Link>
            ) : null}
            {article.kicker && article.kicker !== categoryName && article.kicker.toLowerCase() !== (kindLabel ?? '').toLowerCase() ? <span className={`${chip} text-accent`}>{article.kicker}</span> : null}
            {kindLabel ? <span className={`${chip} border border-ink text-ink`}>{kindLabel}</span> : null}
          </div>
          <h1 className="mt-3 font-sans text-lead font-extrabold leading-[1.08] tracking-tight md:text-headline lg:text-[3.25rem]">{article.title}</h1>
          {article.isSample ? <SampleNotice className="mt-4" /> : null}
          {article.subtitle ? <p className="mt-4 font-serif text-dek text-ink-soft">{article.subtitle}</p> : null}

          {/* Byline row */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-rule py-3">
            <div className="flex items-center gap-3">
              {primaryAuthor ? (
                primaryAuthor.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={primaryAuthor.avatarUrl} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
                ) : (
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-sans text-base font-bold text-paper" aria-hidden="true">
                    {initial(pick(l, primaryAuthor, 'name') || primaryAuthor.name)}
                  </span>
                )
              ) : null}
              <div className="font-sans text-meta text-muted">
                <Byline article={article} showDate={false} size="body" className="text-ink" />
                <p>
                  {ts('published')} <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, l, 'time')} AST</time>
                  {updated ? (
                    <>
                      {' '}
                      · {ts('updated')} <time dateTime={article.updatedAt}>{formatDate(article.updatedAt, l, 'time')}</time>
                    </>
                  ) : null}{' '}
                  · {ts('minRead', { minutes: article.readingMinutes })}
                </p>
              </div>
            </div>
            <ShareBar url={url} title={article.title} />
          </div>
          {translation ? (
            <p className="mt-3 font-sans text-meta">
              <Link href={`/${article.category?.slug ?? 'news'}/${translation.slug}`} locale={translation.locale} className="text-accent underline">
                {translation.locale === 'ar' ? t('readInArabic') : t('readInEnglish')}
              </Link>
            </p>
          ) : null}
        </header>

        {/* Cover */}
        {article.cover ? (
          <figure className="mx-auto mt-6 max-w-5xl">
            <CoverImage media={article.cover} alt={pick(l, article.cover, 'alt') || article.cover.alt || article.title} priority sizes="(min-width: 1024px) 1024px, 100vw" aspect="16/9" />
            <figcaption className="mt-2 flex flex-wrap justify-between gap-2 font-sans text-meta text-muted">
              <span>{article.cover.caption}</span>
              {article.cover.credit ? (
                <span>
                  {isArtwork ? t('artworkCredit') : t('photoCredit')}: {article.cover.credit}
                  {article.cover.license ? ` · ${article.cover.license}` : ''}
                </span>
              ) : null}
            </figcaption>
          </figure>
        ) : null}

        {/* Body */}
        <div className="mx-auto mt-8 grid max-w-5xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-3">
            <DisclosureBox disclosure={article.disclosure} note={article.disclosureNote} siteName={siteName} />
            {isReview ? <ReviewScore score={article.reviewScore} verdict={article.reviewVerdict} pros={article.reviewPros} cons={article.reviewCons} variant="full" /> : null}
            <KeyFacts facts={article.keyFacts} />
            <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: article.bodyHtml }} />
            {isReview ? <ReviewScore score={article.reviewScore} verdict={article.reviewVerdict} pros={article.reviewPros} cons={article.reviewCons} variant="compact" /> : null}

            {article.corrections.length ? (
              <section className="mt-8 border border-rule bg-surface p-4 font-sans text-sm" aria-labelledby="corrections">
                <h2 id="corrections" className="text-kicker font-semibold uppercase tracking-kicker text-muted">
                  {t('corrections')}
                </h2>
                <ul className="mt-2 space-y-2">
                  {article.corrections.map((c) => (
                    <li key={c.correctedAt}>
                      <strong className="text-accent">{t('correctionLabel')}</strong> ({formatDate(c.correctedAt, l, 'short')}): {l === 'ar' ? c.noteAr || c.note : c.note}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <SourcesList sources={article.sources} />

            <div className="mt-8 space-y-3">
              <TagList tags={article.tags} label={t('tags')} />
              {article.companies.length ? (
                <div className="flex flex-wrap items-center gap-2 font-sans text-meta">
                  <span className="uppercase tracking-kicker text-muted">{t('companiesMentioned')}</span>
                  {article.companies.map((c) => (
                    <Link key={c.slug} href={`/companies/${c.slug}`} className="border border-rule px-2 py-0.5 hover:border-accent hover:text-accent">
                      {c.name}
                      {c.isAffiliated ? <span className="ms-1 text-accent">·</span> : null}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="mt-8 flex items-center justify-between border-y border-rule py-2">
              <ShareBar url={url} title={article.title} />
            </div>

            {primaryAuthor ? <AuthorCard author={{ ...primaryAuthor, bio: authorFull?.bio, bioAr: authorFull?.bioAr }} /> : null}
            <p className="mt-6 font-sans text-meta text-muted">{t('reportingNote')}</p>

            <section className="mt-10 border-y-2 border-ink py-6">
              <p className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">{t('newsletterTitle')}</p>
              <p className="mt-1 font-serif text-base">{t('newsletterBody')}</p>
              <div className="mt-3 max-w-md">
                <NewsletterForm source="article" />
              </div>
            </section>
          </div>
        </div>
      </article>

      {article.related.length ? (
        <section className="mt-14">
          <SectionHeading title={t('related')} />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {article.related.slice(0, 4).map((a) => (
              <ArticleCard key={a.id} article={a} variant="standard" />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
