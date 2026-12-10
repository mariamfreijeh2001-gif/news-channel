import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { formatDate, pick } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo/metadata';
import { breadcrumbLd, companyLd, graph } from '@/lib/seo/jsonld';
import { JsonLd } from '@/components/ui/json-ld';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';
import { ReviewQuote } from '@/components/editorial/review-quote';
import { SocialIcon } from '@/components/ui/social-icon';
import { CoverImage } from '@/components/ui/cover-image';
import { ViewBeacon } from '@/components/editorial/view-beacon';

export const revalidate = 600;
type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const company = await (await getRepository()).getCompany(slug);
  if (!company) return {};
  const l = locale as Locale;
  return pageMetadata({
    title: company.seoTitle ?? (pick(l, company, 'name') || company.name),
    description: company.seoDescription ?? pick(l, company, 'tagline') ?? undefined,
    path: `/companies/${slug}`,
    locale: l,
    image: company.cover?.url ?? company.logo?.url ?? undefined,
  });
}

export default async function CompanyPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const repo = await getRepository();
  const [company, settings] = await Promise.all([repo.getCompany(slug), repo.getSettings()]);
  if (!company) notFound();
  const t = await getTranslations('companies');
  const [articles, reviews, all] = await Promise.all([
    repo.listArticles({ locale: l, company: slug, pageSize: 6 }),
    repo.listReviews({ company: slug, limit: 6 }),
    repo.listCompanies(),
  ]);
  const parent = company.parentSlug ? all.find((c) => c.slug === company.parentSlug) : null;
  const children = all.filter((c) => c.parentSlug === company.slug);
  const name = pick(l, company, 'name') || company.name;
  const siteName = l === 'ar' ? settings.nameAr : settings.name;
  const overview = l === 'ar' ? company.overviewHtmlAr || company.overviewHtml : company.overviewHtml;
  const facts: [string, React.ReactNode][] = [
    [t('industry'), company.industry],
    [t('specialization'), company.specialization],
    [t('headquarters'), company.headquarters],
    [t('founded'), company.foundedYear],
    [
      t('website'),
      company.websiteUrl ? (
        <a href={company.websiteUrl} rel="noopener" target="_blank" className="underline hover:text-accent">
          {company.websiteUrl.replace(/^https?:\/\//, '')}
        </a>
      ) : null,
    ],
  ];

  return (
    <>
      <ViewBeacon path={`/companies/${slug}`} locale={locale} />
      <JsonLd data={graph(companyLd(company, l), breadcrumbLd([{ name: 'Home', path: '/' }, { name: t('title'), path: '/companies' }, { name, path: `/companies/${slug}` }], l))} />
      <header className="grid gap-6 border-b border-ink py-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">
            {t(`kind.${company.kind}`)} · {t(`status.${company.status}`)}
          </p>
          <h1 className="mt-2 font-serif text-headline font-medium leading-none md:text-display">{name}</h1>
          {company.tagline ? <p className="mt-3 max-w-2xl font-serif text-dek text-ink-soft">{pick(l, company, 'tagline') || company.tagline}</p> : null}
          <p className="mt-4 border-s-2 border-accent ps-3 font-sans text-sm text-ink-soft">{company.isAffiliated ? t('affiliatedNote', { site: siteName }) : t('partnerNote')}</p>
          {parent ? (
            <p className="mt-2 font-sans text-meta text-muted">
              {l === 'ar' ? 'جزء من' : 'Part of'}{' '}
              <Link href={`/companies/${parent.slug}`} className="underline hover:text-accent">
                {pick(l, parent, 'name') || parent.name}
              </Link>
            </p>
          ) : null}
        </div>
        <div className="flex items-start md:col-span-4 md:justify-end">
          {company.logo?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={company.logo.url} alt={`${company.name} logo`} className="max-h-20 w-auto max-w-[14rem] object-contain" />
          ) : null}
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {company.cover ? <CoverImage media={company.cover} alt={company.cover.alt ?? name} aspect="16/9" sizes="(min-width:1024px) 800px, 100vw" /> : null}
          {overview ? (
            <section className="mt-6">
              <SectionHeading title={t('overview')} />
              <div className="prose mt-4" dangerouslySetInnerHTML={{ __html: overview }} />
            </section>
          ) : null}

          {company.updates.length ? (
            <section className="mt-10">
              <SectionHeading title={t('updates')} />
              <ol className="divide-y divide-rule">
                {company.updates.map((u) => (
                  <li key={`${u.occurredOn}-${u.title}`} className="grid gap-2 py-4 sm:grid-cols-12">
                    <time dateTime={u.occurredOn} className="font-sans text-meta text-muted sm:col-span-3">
                      {formatDate(u.occurredOn, l, 'short')}
                    </time>
                    <div className="sm:col-span-9">
                      <h3 className="font-serif text-card font-medium">{(l === 'ar' ? u.titleAr : null) || u.title}</h3>
                      {u.bodyHtml ? <div className="prose prose-sm mt-1" dangerouslySetInnerHTML={{ __html: u.bodyHtml }} /> : null}
                      {u.linkUrl ? (
                        <a href={u.linkUrl} className="font-sans text-meta underline hover:text-accent">
                          {l === 'ar' ? 'التفاصيل' : 'Details'} ↗
                        </a>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section className="mt-10">
            <SectionHeading title={t('achievements')} />
            {company.achievements.length ? (
              <ul className="divide-y divide-rule">
                {company.achievements.map((a) => (
                  <li key={a.title} className="py-4">
                    <h3 className="font-serif text-card font-medium">
                      {(l === 'ar' ? a.titleAr : null) || a.title}
                      {a.isVerified ? <span className="ms-2 align-middle border border-success px-1 font-sans text-[0.7rem] uppercase tracking-kicker text-success">{l === 'ar' ? 'موثّق' : 'Verified'}</span> : null}
                    </h3>
                    {a.description ? <p className="mt-1 font-serif text-base text-ink-soft">{a.description}</p> : null}
                    <p className="mt-1 font-sans text-meta text-muted">
                      {a.achievedOn ? formatDate(a.achievedOn, l, 'short') : null}
                      {a.evidenceUrl ? (
                        <>
                          {' '}
                          ·{' '}
                          <a href={a.evidenceUrl} rel="noopener" target="_blank" className="underline hover:text-accent">
                            {l === 'ar' ? 'المصدر' : 'Evidence'}
                          </a>
                        </>
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-4 font-serif text-base text-muted">{t('achievementsEmpty')}</p>
            )}
          </section>

          {company.gallery.length ? (
            <section className="mt-10">
              <SectionHeading title={t('gallery')} />
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {company.gallery.map((g) => (
                  <figure key={g.url}>
                    <CoverImage media={g} alt={g.alt ?? ''} aspect="16/9" sizes="(min-width:1024px) 400px, 100vw" />
                    {g.caption ? <figcaption className="mt-1 font-sans text-meta text-muted">{g.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-4 lg:border-s lg:border-rule lg:ps-8">
          <dl className="divide-y divide-rule font-sans text-sm">
            {facts
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="grid grid-cols-5 gap-2 py-2">
                  <dt className="col-span-2 text-muted">{k}</dt>
                  <dd className="col-span-3">{v}</dd>
                </div>
              ))}
          </dl>
          {company.links.length ? (
            <div className="mt-6">
              <h2 className="font-sans text-kicker font-semibold uppercase tracking-kicker text-muted">{t('officialChannels')}</h2>
              <ul className="mt-2 space-y-1 font-sans text-sm">
                {company.links.map((lnk) => (
                  <li key={lnk.url}>
                    <a href={lnk.url} rel="noopener" target="_blank" className="inline-flex items-center gap-2 hover:text-accent">
                      <SocialIcon platform={lnk.platform} className="h-4 w-4" />
                      {lnk.label ?? lnk.platform}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {children.length ? (
            <div className="mt-6">
              <h2 className="font-sans text-kicker font-semibold uppercase tracking-kicker text-muted">{l === 'ar' ? 'الشركات والمنتجات التابعة' : 'Subsidiaries and products'}</h2>
              <ul className="mt-2 space-y-1 font-serif">
                {children.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/companies/${c.slug}`} className="headline-link">
                      {pick(l, c, 'name') || c.name}
                    </Link>
                    <span className="ms-2 font-sans text-meta text-muted">{t(`kind.${c.kind}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="mt-8">
            <h2 className="font-sans text-kicker font-semibold uppercase tracking-kicker text-muted">{t('customerVoices')}</h2>
            {reviews.length ? (
              <div className="divide-y divide-rule">
                {reviews.map((r) => (
                  <ReviewQuote key={r.id} review={r} />
                ))}
              </div>
            ) : (
              <p className="mt-2 font-serif text-base text-muted">{t('customerVoicesEmpty')}</p>
            )}
            <Link href={`/reviews/submit?company=${slug}`} className="mt-3 inline-block font-sans text-sm underline hover:text-accent">
              {l === 'ar' ? 'شارك تجربتك' : 'Share your experience'}
            </Link>
          </div>
        </aside>
      </div>

      {articles.items.length ? (
        <section className="mt-12">
          <SectionHeading title={t('relatedArticles')} />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.items.map((a) => (
              <ArticleCard key={a.id} article={a} variant="standard" />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
