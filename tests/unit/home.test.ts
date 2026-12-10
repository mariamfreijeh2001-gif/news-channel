import { describe, expect, it } from 'vitest';
import { buildHome, filterArticles, paginate } from '@/lib/content/shared';
import type { ArticleSummary, Category } from '@/lib/content/types';

function article(i: number, extra: Partial<ArticleSummary> = {}): ArticleSummary {
  return {
    id: `a${i}`,
    locale: 'en',
    translationGroupId: `g${i}`,
    slug: `story-${i}`,
    kicker: null,
    title: `Story ${i}`,
    subtitle: null,
    excerpt: null,
    kind: 'news',
    disclosure: 'none',
    disclosureNote: null,
    isFeatured: false,
    isEditorsPick: false,
    isBreaking: false,
    readingMinutes: 3,
    publishedAt: new Date(Date.UTC(2026, 0, 30 - i)).toISOString(),
    updatedAt: new Date(Date.UTC(2026, 0, 30 - i)).toISOString(),
    category: { slug: i % 2 ? 'technology' : 'business', name: i % 2 ? 'Technology' : 'Business', nameAr: null },
    cover: null,
    authors: [],
    tags: [{ slug: i % 3 ? 'ai' : 'health', name: 'x', nameAr: null }],
    companies: [],
    viewCount: 100 - i,
    ...extra,
  } as ArticleSummary;
}

const categories: Category[] = [
  { id: 'c1', slug: 'technology', name: 'Technology', nameAr: null, description: null, descriptionAr: null, sortOrder: 1, showInNav: true, showOnHome: true, seoTitle: null, seoDescription: null },
  { id: 'c2', slug: 'business', name: 'Business', nameAr: null, description: null, descriptionAr: null, sortOrder: 2, showInNav: true, showOnHome: false, seoTitle: null, seoDescription: null },
] as Category[];

describe('buildHome', () => {
  const articles = [
    article(1),
    article(2, { isFeatured: true }),
    article(3, { isEditorsPick: true }),
    article(4, { isFeatured: true, isEditorsPick: true }),
    article(5, { kind: 'opinion' }),
    article(6, { kind: 'interview' }),
    article(7),
    article(8),
  ];
  const home = buildHome({ locale: 'en', articles, categories, companies: [], reviews: [], socialPosts: [], trending: [] });

  it('leads with the newest featured story', () => {
    expect(home.lead?.id).toBe('a2');
  });
  it('never repeats a story above the fold', () => {
    const ids = [home.lead!.id, ...home.secondary.map((a) => a.id), ...home.editorsPicks.map((a) => a.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('fills secondary with featured first, then newest', () => {
    expect(home.secondary.map((a) => a.id)).toEqual(['a4', 'a1', 'a3', 'a5']);
  });
  it('only shows categories flagged for the homepage', () => {
    expect(home.sections.map((s) => s.category.slug)).toEqual(['technology']);
  });
  it('groups interviews and opinion by kind', () => {
    expect(home.opinions.map((a) => a.id)).toEqual(['a5']);
    expect(home.interviews.map((a) => a.id)).toEqual(['a6']);
  });
  it('honours explicit placements from the CMS', () => {
    const placed = buildHome({
      locale: 'en', articles, categories, companies: [], reviews: [], socialPosts: [], trending: [],
      placements: { lead: articles[7]!, secondary: [articles[0]!] },
    });
    expect(placed.lead?.id).toBe('a8');
    expect(placed.secondary.map((a) => a.id)).toEqual(['a1']);
  });
});

describe('filterArticles and paginate', () => {
  const all = Array.from({ length: 25 }, (_, i) => article(i + 1));
  it('filters by category, tag and kind', () => {
    expect(filterArticles(all, { locale: 'en', category: 'technology' }).every((a) => a.category?.slug === 'technology')).toBe(true);
    expect(filterArticles(all, { locale: 'en', tag: 'health' }).length).toBe(8);
    expect(filterArticles(all, { locale: 'en', kind: ['opinion'] }).length).toBe(0);
    expect(filterArticles(all, { locale: 'en', exclude: ['a1', 'a2'] }).length).toBe(23);
  });
  it('clamps pages and reports counts', () => {
    const p = paginate(all, 3, 12);
    expect(p.items.length).toBe(1);
    expect(p.pageCount).toBe(3);
    expect(paginate(all, 99, 12).page).toBe(3);
    expect(paginate([], 1, 12).pageCount).toBe(1);
  });
});
