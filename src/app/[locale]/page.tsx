import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getRepository } from '@/lib/content/repository';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { absoluteUrl, uniqueArticles } from '@/lib/utils';
import { SectionHeading } from '@/components/editorial/section-heading';
import { SocialEmbed } from '@/components/editorial/social-embed';
import { ViewBeacon } from '@/components/editorial/view-beacon';
import { HeroGrid } from '@/components/home/hero-grid';
import { LatestRail } from '@/components/home/latest-rail';
import { SectionBlock } from '@/components/home/section-block';
import { TopicsStrip } from '@/components/home/topics-strip';
import { InDepth } from '@/components/home/in-depth';
import { OpinionBlock } from '@/components/home/opinion-block';
import { MostRead } from '@/components/home/most-read';
import { ReviewStrip } from '@/components/home/review-strip';
import { NewsletterBox } from '@/components/home/newsletter-box';
import { EditorsPicks } from '@/components/home/editors-picks';
import { MoreStories } from '@/components/home/more-stories';
import { JsonLd } from '@/components/ui/json-ld';
import { graph, itemListLd } from '@/lib/seo/jsonld';
import { alternates } from '@/lib/seo/metadata';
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
  const [home, settings, river, reviewList] = await Promise.all([
    repo.getHome(l),
    repo.getSettings(),
    // A deeper river than HomeData.latest so the front page stays dense after de-duplication.
    repo.listArticles({ locale: l, pageSize: 32 }).catch(() => null),
    repo.listArticles({ locale: l, kind: 'review', pageSize: 3 }).catch(() => null),
  ]);

  // --- Allocate stories to blocks so nothing repeats above the fold -------------
  const seen = new Set<string>();
  const lead = home.lead && !seen.has(home.lead.id) ? home.lead : null;
  if (lead) seen.add(lead.id);
  const secondary = home.secondary.filter((a) => !seen.has(a.id));
  const heroSide = secondary.slice(0, 2);
  heroSide.forEach((a) => seen.add(a.id));
  const riverItems = river?.items?.length ? river.items : home.latest;
  // Thin editions (few published stories) skip the "Top stories" strip so the
  // Latest river below still has something to show.
  const strip = riverItems.length >= 10 ? uniqueArticles([...secondary.slice(2), ...riverItems], seen, 4) : [];
  const heroIds = new Set(seen);

  let latest = uniqueArticles(riverItems, seen, 8);
  if (latest.length < 3) latest = uniqueArticles([...latest, ...riverItems], new Set([...(lead ? [lead.id] : []), ...heroSide.map((a) => a.id)]), 8);

  // Section blocks prefer stories not shown yet, then repeat (never the hero) to
  // stay full. Interviews and Opinion have their own kind-based block below, and a
  // section with a single story is left for the "More stories" band.
  const KIND_SECTIONS = new Set(['interviews', 'opinion']);
  const sections = home.sections
    .filter((s) => !KIND_SECTIONS.has(s.category.slug))
    .map((s) => {
      const fresh = s.articles.filter((a) => !seen.has(a.id));
      const repeats = s.articles.filter((a) => seen.has(a.id) && !heroIds.has(a.id));
      return { category: s.category, articles: [...fresh, ...repeats].slice(0, 4) };
    })
    .filter((s) => s.articles.length >= 2)
    .slice(0, 6);
  sections.forEach((s) => s.articles.forEach((a) => seen.add(a.id)));

  const interviews = home.interviews.filter((a) => !heroIds.has(a.id));
  const opinions = home.opinions.filter((a) => !heroIds.has(a.id));
  [...interviews, ...opinions].forEach((a) => seen.add(a.id));

  const trending = home.trending.filter((a) => a.disclosure !== 'owned').slice(0, 5);
  const reviews: ArticleSummary[] = (reviewList?.items ?? []).filter((a) => a.kind === 'review');
  const editorsPicks = home.editorsPicks.filter((a) => !heroIds.has(a.id)).slice(0, 5);

  const inDepth = uniqueArticles(riverItems.filter((a) => ['feature', 'analysis', 'explainer'].includes(a.kind)), seen, 3);
  inDepth.forEach((a) => seen.add(a.id));

  const more = uniqueArticles(
    [...riverItems, ...home.sections.flatMap((s) => s.articles), ...home.editorsPicks, ...home.interviews, ...home.opinions, ...home.customerStories],
    seen,
    8,
  );

  const heroArticles = [...(lead ? [lead] : []), ...heroSide, ...strip];

  return (
    <>
      <ViewBeacon path="/" locale={locale} />
      <JsonLd data={graph(itemListLd(heroArticles, l, t('leadStories')))} />

      {/* 1. Hero */}
      <HeroGrid lead={lead} secondary={heroSide} strip={strip} />
      <TopicsStrip articles={riverItems} />

      {/* 2. Body: main column + sidebar */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-8">
          <LatestRail articles={latest} />
          {sections.map((s, idx) => (
            <SectionBlock key={s.category.slug} category={s.category} articles={s.articles} flip={idx % 2 === 1} />
          ))}
          <OpinionBlock interviews={interviews} opinions={opinions} />
        </div>

        <aside className="flex min-w-0 flex-col gap-8 lg:col-span-4 lg:border-s lg:border-rule lg:ps-8">
          <MostRead articles={trending} />
          <ReviewStrip reviews={reviews} />
          <NewsletterBox settings={settings} source="homepage" />
          <EditorsPicks articles={editorsPicks} />
        </aside>
      </div>

      {/* 3. Social highlights, only when the CMS has featured posts */}
      {home.socialPosts.length ? (
        <section className="mt-10">
          <SectionHeading title={t('social')} tone="ink" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.socialPosts.map((p) => (
              <SocialEmbed key={p.id} post={p} />
            ))}
          </div>
        </section>
      ) : null}

      {/* 4. In depth: features, analysis and explainers not shown above */}
      <InDepth articles={inDepth} />

      {/* 5. More stories band */}
      <MoreStories articles={more} />
    </>
  );
}
