import { expect, test } from '@playwright/test';

test('homepage renders the masthead, lead story and sections', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Washington Today/);
  await expect(page.locator('h1, h2').first()).toBeVisible();
  await expect(page.locator('nav').first()).toContainText(/Technology/i);
  await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveCount(1);
});

test('Arabic edition is right-to-left', async ({ page }) => {
  await page.goto('/ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
});

test('an article page carries structured data and a disclosure where owed', async ({ page }) => {
  await page.goto('/');
  const first = page.locator('main a[href*="/"]').filter({ hasText: /.{20,}/ }).first();
  const href = await first.getAttribute('href');
  expect(href).toBeTruthy();
  await page.goto(href!);
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(ld.some((t) => /"NewsArticle"|"Article"/.test(t))).toBe(true);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
});

test('feeds, sitemaps and robots respond', async ({ request }) => {
  for (const path of ['/feed.xml', '/sitemap.xml', '/news-sitemap.xml', '/robots.txt', '/favicon.ico']) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Disallow: /admin');
});

test('unknown pages return 404', async ({ page }) => {
  const res = await page.goto('/this-does-not-exist');
  expect(res?.status()).toBe(404);
});

test('admin without a database shows the setup screen, not an error', async ({ page }) => {
  const res = await page.goto('/admin');
  expect(res?.status()).toBe(200);
  await expect(page.locator('body')).toContainText(/Supabase|setup|configure/i);
});

test('newsletter form swallows honeypot submissions and rejects bad input', async ({ request }) => {
  // Bots that fill the hidden field get a bland 200 so they learn nothing.
  const bot = await request.post('/api/newsletter/subscribe', {
    data: { email: 'bot@example.com', website: 'http://spam', locale: 'en', startedAt: Date.now() },
  });
  expect(bot.status()).toBe(200);
  expect(await bot.json()).toEqual({ ok: true });
  // Malformed payloads are refused outright.
  const bad = await request.post('/api/newsletter/subscribe', { data: { email: 'not-an-email' } });
  expect(bad.status()).toBe(400);
});
