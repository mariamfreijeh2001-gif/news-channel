import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { graph, personLd } from '@/lib/seo/jsonld';
import { JsonLd } from '@/components/ui/json-ld';
import { ArticleCard } from '@/components/editorial/article-card';
import { Pagination } from '@/components/ui/pagination';
import { SocialIcon } from '@/components/ui/social-icon';

export const revalidate = 300;
type Props = { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const author = await (await getRepository()).getAuthor(slug);
  if (!author) return {};
  const l = locale as Locale;
  return pageMetadata({ title: author.name, description: (l === 'ar' ? author.bioAr : author.bio) ?? undefined, path: `/authors/${slug}`, locale: l });
}

export default async function AuthorPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const { page: pageParam } = await searchParams;
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const author = await repo.getAuthor(slug);
  if (!author) notFound();
  const t = await getTranslations('authors');
  const page = Math.max(1, Number(pageParam ?? 1) || 1);
  const list = await repo.listArticles({ locale: l, author: slug, page, pageSize: 12 });
  const name = pick(l, author, 'name') || author.name;
  return (
    <>
      <JsonLd data={graph(personLd(author, list.items, l))} />
      <header className="grid gap-6 border-b border-ink py-8 md:grid-cols-12">
        <div className="md:col-span-2">
          {author.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={author.avatarUrl} alt={name} className="h-28 w-28 object-cover grayscale" />
          ) : null}
        </div>
        <div className="md:col-span-10">
          <p className="font-sans text-kicker uppercase tracking-kicker text-muted">{author.isStaff ? t('staff') : t('contributor')}</p>
          <h1 className="mt-1 font-serif text-headline font-medium">{name}</h1>
          {author.title ? <p className="font-sans text-meta text-muted">{pick(l, author, 'title') || author.title}</p> : null}
          {author.bio ? <p className="mt-3 max-w-2xl font-serif text-dek text-ink-soft">{l === 'ar' ? author.bioAr || author.bio : author.bio}</p> : null}
          {author.links.length || author.emailPublic ? (
            <ul className="mt-4 flex flex-wrap gap-4 font-sans text-meta">
              {author.links.map((lnk) => (
                <li key={lnk.url}>
                  <a href={lnk.url} rel="me noopener" target="_blank" className="inline-flex items-center gap-1 hover:text-accent">
                    <SocialIcon platform={lnk.platform} className="h-4 w-4" /> {lnk.platform}
                  </a>
                </li>
              ))}
              {author.emailPublic ? (
                <li>
                  <a href={`mailto:${author.emailPublic}`} className="hover:text-accent">
                    {author.emailPublic}
                  </a>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>
      </header>
      <h2 className="mt-8 font-sans text-sm font-semibold uppercase tracking-kicker">{t('articlesBy', { name })}</h2>
      <section className="mt-4 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {list.items.map((a) => (
          <ArticleCard key={a.id} article={a} variant="standard" />
        ))}
      </section>
      <Pagination page={list.page} pageCount={list.pageCount} basePath={`/authors/${slug}`} />
    </>
  );
}
