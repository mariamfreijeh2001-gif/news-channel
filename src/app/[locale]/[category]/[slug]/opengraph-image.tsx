import { ImageResponse } from 'next/og';
import { getRepository } from '@/lib/content/repository';
import type { Locale } from '@/lib/content/types';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Article preview';

/**
 * Social preview image, rendered on demand. Uses the typographic identity so
 * every share is recognisably ours even when the story has no photograph.
 */
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const repo = await getRepository();
  const [article, settings] = await Promise.all([repo.getArticle(locale as Locale, slug), repo.getSettings()]);
  const rtl = locale === 'ar';
  const title = article?.title ?? settings.name;
  const kicker = article?.kicker ?? article?.category?.name ?? '';
  const name = rtl ? settings.nameAr : settings.name;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f7f5f0',
          color: '#121212',
          padding: '56px 64px',
          fontFamily: 'serif',
          direction: rtl ? 'rtl' : 'ltr',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 10, height: 48, background: '#8a1538' }} />
          <div style={{ fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', color: '#8a1538', fontFamily: 'sans-serif' }}>{kicker}</div>
        </div>
        <div style={{ fontSize: title.length > 80 ? 54 : 66, lineHeight: 1.08, fontWeight: 600, letterSpacing: -1, maxWidth: 1040 }}>{title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: 'sans-serif' }}>
          <div style={{ fontSize: 24, color: '#6b6760' }}>{article?.authors.map((a) => a.name).join(', ') ?? ''}</div>
          <div style={{ fontSize: 36, fontWeight: 700, fontFamily: 'serif' }}>{name}</div>
        </div>
      </div>
    ),
    size,
  );
}
