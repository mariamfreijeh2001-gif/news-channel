import { describe, expect, it } from 'vitest';
import { absoluteUrl, articlePath, localePath, pick, slugify, truncate, stripHtml } from '@/lib/utils';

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
