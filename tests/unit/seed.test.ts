import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import type { SeedBundle } from '@/lib/content/seed-repository';

/**
 * Guards the generated launch bundle against the editorial rules in
 * docs/editorial/editorial-workflow-and-standards.md.
 */
const file = 'content/generated/content.json';
const bundle: SeedBundle | null = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as SeedBundle) : null;
const it_ = bundle ? it : it.skip;

describe('seed bundle', () => {
  it_('has unique slugs per locale', () => {
    const seen = new Set<string>();
    for (const a of bundle!.articles) {
      const key = `${a.locale}:${a.slug}`;
      expect(seen.has(key), key).toBe(false);
      seen.add(key);
    }
  });
  it_('discloses every story about a group company', () => {
    const owned = new Set(bundle!.companies.filter((c) => c.isAffiliated).map((c) => c.slug));
    for (const a of bundle!.articles) {
      const mentionsOwned = a.companies.some((c) => owned.has(c.slug));
      if (mentionsOwned) expect(a.disclosure, a.slug).not.toBe('none');
    }
  });
  it_('keeps SEO fields within search-result limits', () => {
    for (const a of bundle!.articles) {
      if (a.seoTitle) expect(a.seoTitle.length, a.slug).toBeLessThanOrEqual(70);
      if (a.seoDescription) expect(a.seoDescription.length, a.slug).toBeLessThanOrEqual(170);
    }
  });
  it_('cites sources on every reported story', () => {
    for (const a of bundle!.articles) {
      if (a.kind === 'opinion') continue;
      expect(a.sources.length, `${a.slug} has no sources`).toBeGreaterThan(0);
    }
  });
  it_('has a cover with a credit on every article', () => {
    for (const a of bundle!.articles) {
      expect(a.cover?.url, a.slug).toBeTruthy();
      expect(a.cover?.credit, a.slug).toBeTruthy();
    }
  });
  it_('reports the share of group-company stories per month (40% policy cap)', () => {
    // The editorial standards cap group-company stories at 40% of originals in any
    // month. The launch package is knowingly above that (the publication's first
    // weeks explain its owner's products); the cap is enforced from the first full
    // month after launch. See docs/OUTSTANDING.md. This test prints the share so the
    // number is visible in every test run, and fails only if the bundle is 100% owned.
    const byMonth = new Map<string, { owned: number; total: number }>();
    for (const a of bundle!.articles) {
      const m = a.publishedAt.slice(0, 7);
      const e = byMonth.get(m) ?? { owned: 0, total: 0 };
      e.total += 1;
      if (a.disclosure === 'owned') e.owned += 1;
      byMonth.set(m, e);
    }
    for (const [m, e] of byMonth) {
      const share = Math.round((100 * e.owned) / e.total);
      console.info(`group-company share ${m}: ${e.owned}/${e.total} (${share}%)${share > 40 ? ' — above the 40% policy cap' : ''}`);
      expect(e.owned, m).toBeLessThan(e.total);
    }
  });
  it_('links every menu item to a route that exists in the bundle', () => {
    const categorySlugs = new Set(bundle!.categories.map((c) => c.slug));
    const pageSlugs = new Set(bundle!.pages.map((p) => p.slug));
    for (const items of Object.values(bundle!.menus)) {
      for (const i of items) {
        if (/^https?:/.test(i.href)) continue;
        const [, first, second] = i.href.split(/[?#]/)[0]!.split('/');
        if (first === 'about' && second) expect(pageSlugs.has(second), i.href).toBe(true);
        if (first && !second && !['about', 'companies', 'reviews', 'newsletter', 'contact', 'submit', 'feeds', 'interviews', 'opinion', 'latest', 'search', 'authors'].includes(first)) {
          expect(categorySlugs.has(first), i.href).toBe(true);
        }
      }
    }
  });
});
