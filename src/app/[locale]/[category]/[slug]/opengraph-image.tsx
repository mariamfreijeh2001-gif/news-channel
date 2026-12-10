import { ImageResponse } from 'next/og';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';
import { formatScore } from '@/lib/utils';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Article preview';

/** Section colour pairs, kept in step with the generated covers in scripts/build-seed.ts. */
const PALETTE: Record<string, [string, string]> = {
  'technology': ['#0f2a5f', '#1c4d9c'],
  'artificial-intelligence': ['#2a1a5e', '#5b3fb5'],
  'business': ['#1f2937', '#374151'],
  'startups': ['#0f4c5c', '#1b7f8f'],
  'healthcare-technology': ['#11473a', '#1f7a5c'],
  'innovation': ['#5a3a0b', '#a06a16'],
  'digital-transformation': ['#1e1b4b', '#4338ca'],
  'middle-east-gcc': ['#5a0f25', '#8a1538'],
  'interviews': ['#18181b', '#3f3f46'],
  'opinion': ['#3b0d0d', '#7a1c1c'],
  'company-news': ['#0b3b4f', '#166a8a'],
};

/**
 * Social preview image, rendered on demand in the news-graphic style of the
 * generated covers: section gradient, category chip, bold headline, byline
 * and masthead. Reviews show the score badge; sample content is labelled.
 */
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const repo = await getRepository();
  const [article, settings] = await Promise.all([repo.getArticle(locale as Locale, slug), repo.getSettings()]);
  const rtl = locale === 'ar';
  const title = article?.title ?? settings.name;
  const category = (rtl ? article?.category?.nameAr : null) || article?.category?.name || '';
  const name = rtl ? settings.nameAr : settings.name;
  const [c1, c2] = PALETTE[article?.category?.slug ?? ''] ?? ['#1f2937', '#4b5563'];
  const score = article?.kind === 'review' ? formatScore(article.reviewScore) : null;
  const sample = article?.isSample ? (rtl ? 'نموذج' : 'Sample') : null;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
          color: '#ffffff',
          padding: '48px 64px 48px 76px',
          fontFamily: 'sans-serif',
          direction: rtl ? 'rtl' : 'ltr',
          position: 'relative',
        }}
      >
        <div style={{ position: 'absolute', top: 0, bottom: 0, [rtl ? 'right' : 'left']: 0, width: 12, background: '#8a1538' }} />
        <div style={{ position: 'absolute', top: -160, [rtl ? 'left' : 'right']: -120, width: 520, height: 520, borderRadius: 260, background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {category ? (
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: rtl ? 0 : 2, textTransform: 'uppercase', background: '#8a1538', padding: '6px 12px' }}>{category}</div>
          ) : null}
          {sample ? <div style={{ fontSize: 22, fontWeight: 700, textTransform: 'uppercase', border: '2px solid rgba(255,255,255,0.7)', padding: '4px 10px' }}>{sample}</div> : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          {score ? (
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', width: 150, height: 150, borderRadius: 75, background: '#121212', border: '6px solid #8a1538', flexShrink: 0 }}>
              <span style={{ fontSize: 60, fontWeight: 800 }}>{score}</span>
              <span style={{ fontSize: 22, fontWeight: 600, opacity: 0.8 }}>/10</span>
            </div>
          ) : null}
          <div style={{ fontSize: title.length > 80 ? 48 : 58, lineHeight: 1.1, fontWeight: 800, letterSpacing: -1, maxWidth: score ? 860 : 1020 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 24, opacity: 0.85 }}>{article?.authors.map((a) => (rtl ? a.nameAr || a.name : a.name)).join(', ') ?? ''}</div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>{name}</div>
        </div>
      </div>
    ),
    size,
  );
}
