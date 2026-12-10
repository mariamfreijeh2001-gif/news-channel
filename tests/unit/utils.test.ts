import { describe, expect, it } from 'vitest';
import { absoluteUrl, articlePath, formatScore, localePath, pick, relativeTime, slugify, truncate, stripHtml, uniqueArticles } from '@/lib/utils';

describe('locale paths', () => {
  it('leaves English unprefixed and prefixes Arabic', () => {
    expect(localePath('/technology', 'en')).toBe('/technology');
    expect(localePath('/technology', 'ar')).toBe('/ar/technology');
    expect(localePath('/', 'ar')).toBe('/ar');
  });
  it('builds absolute URLs from the site origin', () => {
    expect(absoluteUrl('/feed.xml', 'ar')).toMatch(/\/ar\/feed\.xml$/);
    expect(absoluteUrl('/')).toMatch(/^https?:\/\/[^/]+\/$/);
  });
  it('places articles under their category', () => {
    expect(articlePath({ slug: 'a-story', category: { slug: 'business' } })).toBe('/business/a-story');
    expect(articlePath({ slug: 'a-story', category: null })).toBe('/news/a-story');
  });
});

describe('pick', () => {
  const row = { title: 'Hello', titleAr: 'مرحبا', empty: 'x', emptyAr: '' };
  it('prefers the Arabic field for ar and falls back to English', () => {
    expect(pick('ar', row, 'title')).toBe('مرحبا');
    expect(pick('en', row, 'title')).toBe('Hello');
    expect(pick('ar', row, 'empty')).toBe('x');
    expect(pick('ar', row, 'missing')).toBe('');
  });
});

describe('text helpers', () => {
  it('slugifies Latin and Arabic text', () => {
    expect(slugify('Row-Level Security, explained!')).toBe('row-level-security-explained');
    expect(slugify('Café au lait')).toBe('cafe-au-lait');
    expect(slugify('الذكاء الاصطناعي في قطر')).toBe('الذكاء-الاصطناعي-في-قطر');
  });
  it('truncates on a word boundary with an ellipsis', () => {
    const out = truncate('The quick brown fox jumps over the lazy dog', 20);
    expect(out.length).toBeLessThanOrEqual(20);
    expect(out.endsWith('…')).toBe(true);
    expect(truncate('short', 20)).toBe('short');
  });
  it('strips tags and collapses whitespace', () => {
    expect(stripHtml('<p>Hello <b>world</b></p>\n<p>again</p>')).toBe('Hello world again');
  });
});

describe('relativeTime', () => {
  const now = new Date('2026-12-10T12:00:00Z');
  it('speaks in hours and days within a week', () => {
    expect(relativeTime('2026-12-10T09:00:00Z', 'en', now)).toBe('3 hours ago');
    expect(relativeTime('2026-12-10T11:50:00Z', 'en', now)).toBe('10 minutes ago');
    expect(relativeTime('2026-12-08T12:00:00Z', 'en', now)).toBe('2 days ago');
    expect(relativeTime('2026-12-10T09:00:00Z', 'ar', now)).toContain('ساعات');
  });
  it('falls back to the short date when older than a week or in the future', () => {
    expect(relativeTime('2026-11-20T12:00:00Z', 'en', now)).toBe('20 Nov 2026');
    expect(relativeTime('2026-12-20T12:00:00Z', 'en', now)).toBe('20 Dec 2026');
  });
  it('formats review scores with one decimal', () => {
    expect(formatScore(8.5)).toBe('8.5');
    expect(formatScore(9)).toBe('9.0');
    expect(formatScore(null)).toBeNull();
    expect(formatScore(12)).toBe('10.0');
  });
});

describe('uniqueArticles', () => {
  it('de-duplicates, honours the limit and only marks taken items as seen', () => {
    const seen = new Set<string>(['a']);
    const items = [{ id: 'a' }, { id: 'b' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
    expect(uniqueArticles(items, seen, 2).map((x) => x.id)).toEqual(['b', 'c']);
    expect(seen.has('d')).toBe(false);
    expect(uniqueArticles(items, seen).map((x) => x.id)).toEqual(['d']);
  });
});
