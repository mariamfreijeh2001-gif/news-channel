/**
 * Content build: validates the files under content/, renders Markdown to
 * sanitised HTML and writes
 *   - content/generated/content.json   (read by the site when CONTENT_SOURCE=seed)
 *   - supabase/seed.sql                (idempotent INSERTs for Supabase)
 *   - public/images/covers/<slug>.svg  (generated news-graphic covers for articles without photography)
 *
 * Usage: npm run content:build [-- --publish]
 *   --publish  honours `status: published` in front matter. Without it every
 *              article is written to seed.sql as `draft` so nothing goes live
 *              before an editor approves it. content.json always uses the
 *              front-matter status so previews show the full site.
 */
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import YAML from 'yaml';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import { z } from 'zod';

const root = path.resolve(__dirname, '..');
const PUBLISH = process.argv.includes('--publish');

// ---------------------------------------------------------------------------
// Schemas
// ---------------------------------------------------------------------------
const Media = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  alt_ar: z.string().optional(),
  caption: z.string().optional(),
  caption_ar: z.string().optional(),
  credit: z.string().min(1),
  credit_url: z.string().url().optional(),
  license: z.string().optional(),
  width: z.number().int().optional(),
  height: z.number().int().optional(),
});

const Category = z.object({
  slug: z.string(), name: z.string(), name_ar: z.string().optional(), description: z.string().optional(),
  description_ar: z.string().optional(), sort_order: z.number().int().default(100),
  show_in_nav: z.boolean().default(true), show_on_home: z.boolean().default(true),
  seo_title: z.string().optional(), seo_description: z.string().optional(),
});

const Author = z.object({
  slug: z.string(), name: z.string(), name_ar: z.string().optional(), title: z.string().optional(), title_ar: z.string().optional(),
  bio: z.string().optional(), bio_ar: z.string().optional(), avatar: Media.optional(), email_public: z.string().email().optional(),
  links: z.array(z.object({ platform: z.string(), url: z.string().url() })).default([]),
  is_staff: z.boolean().default(true), is_public: z.boolean().default(true), sort_order: z.number().int().default(100),
});

const Company = z.object({
  slug: z.string(), name: z.string(), name_ar: z.string().optional(),
  kind: z.enum(['holding', 'subsidiary', 'product', 'project', 'partner']).default('product'),
  status: z.enum(['active', 'in_development', 'demo', 'retired']).default('active'),
  parent: z.string().optional(), tagline: z.string().optional(), tagline_ar: z.string().optional(),
  industry: z.string().optional(), specialization: z.string().optional(), headquarters: z.string().optional(),
  founded_year: z.number().int().optional(), website_url: z.string().optional(),
  is_affiliated: z.boolean().default(true), is_featured: z.boolean().default(false), sort_order: z.number().int().default(100),
  logo: Media.optional(), cover: Media.optional(),
  links: z.array(z.object({ platform: z.string(), url: z.string().url(), label: z.string().optional(), is_verified: z.boolean().default(false) })).default([]),
  overview: z.string().optional(), overview_ar: z.string().optional(),
  achievements: z.array(z.object({ title: z.string(), title_ar: z.string().optional(), description: z.string().optional(), achieved_on: z.string().optional(), evidence_url: z.string().optional(), is_verified: z.boolean().default(false) })).default([]),
  updates: z.array(z.object({ title: z.string(), title_ar: z.string().optional(), body: z.string().optional(), kind: z.string().default('update'), link_url: z.string().optional(), occurred_on: z.coerce.string() })).default([]),
  gallery: z.array(Media).default([]),
  seo_title: z.string().optional(), seo_description: z.string().optional(), review_notes: z.string().optional(),
});

const Article = z.object({
  slug: z.string().regex(/^[a-z0-9؀-ۿ-]+$/),
  locale: z.enum(['en', 'ar']).default('en'),
  translation_of: z.string().optional(),
  title: z.string().min(10).max(160),
  subtitle: z.string().optional(),
  kicker: z.string().optional(),
  excerpt: z.string().min(40),
  kind: z.enum(['news', 'feature', 'analysis', 'explainer', 'interview', 'opinion', 'company_news', 'customer_story', 'product_update', 'event', 'review']).default('news'),
  // Editorial product reviews (kind: review). The score is the reviewer's, 0–10
  // with one decimal; the verdict is one line shown beside the score badge.
  review_score: z.number().min(0).max(10).optional(),
  review_verdict: z.string().max(140).optional(),
  review_pros: z.array(z.string()).default([]),
  review_cons: z.array(z.string()).default([]),
  // Demonstration content: rendered with a "sample article" notice and never published.
  is_sample: z.boolean().default(false),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  authors: z.array(z.string()).min(1),
  companies: z.array(z.string()).default([]),
  disclosure: z.enum(['none', 'owned', 'sponsored', 'affiliate', 'partner']).default('none'),
  disclosure_note: z.string().optional(),
  cover: Media.nullable().optional(),
  status: z.enum(['draft', 'in_review', 'published']).default('draft'),
  published_at: z.coerce.date(),
  is_featured: z.boolean().default(false),
  is_editors_pick: z.boolean().default(false),
  seo_title: z.string().max(70).optional(),
  seo_description: z.string().max(170).optional(),
  sources: z.array(z.object({ title: z.string(), url: z.string().url().optional(), publisher: z.string().optional(), accessed: z.coerce.string().optional() })).default([]),
  key_facts: z.array(z.object({ label: z.string(), value: z.coerce.string(), source: z.string().optional() })).default([]),
  review_notes: z.string().optional(),
});

const Page = z.object({
  slug: z.string(), locale: z.enum(['en', 'ar']).default('en'), title: z.string(), subtitle: z.string().optional(),
  status: z.enum(['draft', 'published']).default('published'), seo_title: z.string().optional(), seo_description: z.string().optional(),
  show_in_footer: z.boolean().default(false), sort_order: z.number().int().default(100),
});

const Review = z.object({
  id: z.string().optional(), kind: z.string(), locale: z.enum(['en', 'ar']).default('en'), company: z.string().optional(), article: z.string().optional(),
  headline: z.string().optional(), body: z.string(), rating: z.number().int().min(1).max(5).optional(), author_name: z.string(),
  author_title: z.string().optional(), author_organization: z.string().optional(), external_url: z.string().optional(), external_outlet: z.string().optional(),
  is_verified: z.boolean().default(false), published_at: z.coerce.date(), is_featured: z.boolean().default(false), consent_on_file: z.boolean().default(false),
});

const Newsletter = z.object({
  slug: z.string(), locale: z.enum(['en', 'ar']).default('en'), subject: z.string(), preheader: z.string().optional(),
  sent_at: z.coerce.date(), articles: z.array(z.string()).default([]), status: z.enum(['draft', 'sent']).default('draft'),
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const SANITIZE: sanitizeHtml.IOptions = {
  allowedTags: [
    'p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'a', 'strong', 'em', 'u', 's', 'code', 'pre', 'hr', 'br',
    'figure', 'figcaption', 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'iframe', 'span', 'sup', 'sub', 'cite',
  ],
  allowedAttributes: {
    a: ['href', 'title', 'rel', 'target'], img: ['src', 'alt', 'width', 'height', 'loading'],
    iframe: ['src', 'title', 'allow', 'allowfullscreen', 'width', 'height'], th: ['scope'], td: ['colspan', 'rowspan'], span: ['class'], '*': ['id'],
  },
  allowedIframeHostnames: ['www.youtube-nocookie.com', 'www.youtube.com', 'player.vimeo.com', 'www.linkedin.com'],
  allowedSchemes: ['http', 'https', 'mailto'],
  transformTags: {
    a: (tagName, attribs) => {
      const href = attribs.href ?? '';
      const external = /^https?:\/\//.test(href) && !href.includes('washingtontoday.net');
      return { tagName, attribs: external ? { ...attribs, rel: 'noopener', target: '_blank' } : attribs };
    },
  },
};

/** Slug for in-page anchors: "Cookies and consent" -> "cookies-and-consent". */
function headingId(text: string): string {
  return text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\u0600-\u06ff\s-]/g, '').trim().replace(/\s+/g, '-');
}

export function renderMarkdown(md: string): { html: string; text: string } {
  const raw = marked.parse(md, { gfm: true, breaks: false }) as string;
  // Give h2/h3 headings stable ids so policy pages can be deep-linked (e.g. /about/privacy#cookies).
  const withIds = raw.replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (_m, tag: string, inner: string) => {
    const id = headingId(inner.replace(/<[^>]+>/g, ''));
    return id ? `<${tag} id="${id}">${inner}</${tag}>` : `<${tag}>${inner}</${tag}>`;
  });
  const html = sanitizeHtml(withIds, SANITIZE);
  const text = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  return { html, text };
}

function parseFrontMatter(src: string): { data: unknown; body: string } {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error('missing front matter');
  return { data: YAML.parse(m[1]!), body: m[2] ?? '' };
}

function stableId(ns: string, key: string): string {
  // Deterministic UUIDv5-like id so re-running the seed is idempotent.
  const h = createHash('sha1').update(`${ns}:${key}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-${((parseInt(h.slice(16, 18), 16) & 0x3f) | 0x80).toString(16).padStart(2, '0')}${h.slice(18, 20)}-${h.slice(20, 32)}`;
}

function sql(v: unknown): string {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (v instanceof Date) return `'${v.toISOString()}'`;
  if (Array.isArray(v)) return `array[${v.map((x) => sql(x)).join(', ')}]::text[]`;
  if (typeof v === 'object') return `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
  return `'${String(v).replace(/'/g, "''")}'`;
}

/** JSON column literal (arrays of objects go to jsonb, not text[]). */
function jsonb(v: unknown): string {
  return `'${JSON.stringify(v ?? []).replace(/'/g, "''")}'::jsonb`;
}

function wordCount(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

async function readDir(dir: string, ext: string): Promise<{ file: string; src: string }[]> {
  try {
    const files = (await readdir(dir)).filter((f) => f.endsWith(ext)).sort();
    return Promise.all(files.map(async (f) => ({ file: f, src: await readFile(path.join(dir, f), 'utf8') })));
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Generated cover (SVG) for stories without photography: a news-channel style
// graphic rather than a stock photo pretending to be related to the story.
// It never repeats the headline (the headline is rendered in HTML beside or
// above the image on every layout). It carries a two-tone diagonal gradient in
// the section's colour, a large geometric motif chosen by a hash of the slug so
// no two covers are identical, a small section label and masthead in the top
// corners, and the accent bar. The bottom 45 % carries no text: cards overlay
// their own headline and category chip there.
// ---------------------------------------------------------------------------
function escapeXml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Section colour pairs (deep → lighter) keyed by category slug. */
const COVER_PALETTE: Record<string, [string, string]> = {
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
const COVER_DEFAULT: [string, string] = ['#1f2937', '#4b5563'];
const COVER_ACCENT = '#8a1538';

function typographicCover(opts: { title?: string; kicker?: string; category: string; categorySlug?: string; locale: 'en' | 'ar'; seed: string; siteName: string }): string {
  const W = 1600, H = 900; // 16:9, the news thumbnail ratio used across the site
  const hash = createHash('md5').update(opts.seed).digest();
  const rtl = opts.locale === 'ar';
  const [c1, c2] = COVER_PALETTE[opts.categorySlug ?? ''] ?? COVER_DEFAULT;
  const bar = 12;
  const margin = 72 + bar; // inside the accent bar
  // SVG text-anchor is direction-relative: with direction="rtl", "start" anchors
  // the text at the given x and runs it leftwards, so the same anchor words work
  // for both editions once x is mirrored.
  const startX = rtl ? W - margin : margin;
  const endX = rtl ? margin : W - margin;
  const font = "Arial, Helvetica, 'Liberation Sans', 'DejaVu Sans', sans-serif";

  // Motif, chosen by the slug hash so covers in one section still differ:
  // 0 = concentric rings, 1 = dotted grid, 2 = diagonal bands, 3 = quarter-circle.
  // All text sits in the top 20 % of the image; the bottom 45 % carries only the
  // motif, because cards overlay a headline and category chip on that area.
  const variant = hash[0]! % 4;
  const fx = 0.5 + (hash[1]! / 255) * 0.35; // 50–85 % across (mirrored for rtl)
  const cx = Math.round((rtl ? 1 - fx : fx) * W);
  const cy = Math.round(H * (0.3 + (hash[2]! / 255) * 0.4));
  let motif = '';
  if (variant === 0) {
    const rings = 6 + (hash[3]! % 4);
    const step = Math.round(H * (0.09 + (hash[4]! / 255) * 0.04));
    motif = Array.from({ length: rings }, (_, i) =>
      `<circle cx="${cx}" cy="${cy}" r="${(i + 1) * step}" fill="none" stroke="#ffffff" stroke-opacity="${Math.max(0.05, 0.2 - i * 0.018).toFixed(3)}" stroke-width="${i === 0 ? 4 : 3}"/>`,
    ).join('') + `<circle cx="${cx}" cy="${cy}" r="${Math.round(step * 0.5)}" fill="#ffffff" fill-opacity="0.16"/>`;
  } else if (variant === 1) {
    const gap = 40 + (hash[3]! % 3) * 8;
    const ox = rtl ? bar + 40 : Math.round(W * 0.38);
    const dots: string[] = [];
    for (let x = ox; x < (rtl ? W * 0.62 : W - bar - 20); x += gap) {
      for (let y = Math.round(H * 0.12); y < H - 20; y += gap) {
        // Dots grow towards the far corner so the field has a direction.
        const t = Math.min(1, (rtl ? (W * 0.62 - x) / (W * 0.62) : (x - ox) / (W - ox)) * 0.6 + (y / H) * 0.6);
        dots.push(`<circle cx="${x}" cy="${y}" r="${(2.5 + t * 3).toFixed(1)}" fill="#ffffff" fill-opacity="${(0.14 + t * 0.2).toFixed(2)}"/>`);
      }
    }
    motif = dots.join('');
  } else if (variant === 2) {
    const bands = 3 + (hash[3]! % 3);
    const width = 90 + (hash[4]! % 60);
    const gap = width * (1.4 + (hash[5]! / 255) * 0.6);
    const angle = rtl ? -32 : 32;
    const x0 = rtl ? W * 0.05 : W * 0.45;
    motif = Array.from({ length: bands }, (_, i) =>
      `<rect x="${Math.round(x0 + i * gap)}" y="-400" width="${width}" height="${H + 800}" fill="#ffffff" fill-opacity="${(0.12 - i * 0.015).toFixed(3)}" transform="rotate(${angle} ${W / 2} ${H / 2})"/>`,
    ).join('');
  } else {
    // Quarter-circle anchored at the far bottom corner, with a smaller echo.
    const r = Math.round(H * (0.75 + (hash[3]! / 255) * 0.35));
    const ax = rtl ? bar : W - bar;
    motif = `<circle cx="${ax}" cy="${H}" r="${r}" fill="#ffffff" fill-opacity="0.1"/>` +
      `<circle cx="${ax}" cy="${H}" r="${Math.round(r * 0.6)}" fill="#ffffff" fill-opacity="0.08"/>` +
      `<circle cx="${ax}" cy="${H}" r="${Math.round(r * 0.3)}" fill="#ffffff" fill-opacity="0.08"/>`;
  }

  // Section label: small, letter-spaced, 70 % white, in the top-start corner.
  const label = rtl ? opts.category : opts.category.toUpperCase();
  const labelSize = 28;
  const baseline = 86;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" direction="${rtl ? 'rtl' : 'ltr'}" role="img" aria-label="${escapeXml(opts.category)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${motif}
  <rect x="${rtl ? W - bar : 0}" y="0" width="${bar}" height="${H}" fill="${COVER_ACCENT}"/>
  <text x="${startX}" y="${baseline}" font-family="${font}" font-size="${labelSize}" font-weight="700"${rtl ? '' : ' letter-spacing="4"'} fill="#ffffff" fill-opacity="0.7" text-anchor="start">${escapeXml(label)}</text>
  <text x="${endX}" y="${baseline}" font-family="${font}" font-size="24" font-weight="600" fill="#ffffff" fill-opacity="0.7" text-anchor="end">${escapeXml(opts.siteName)}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const errors: string[] = [];
  const fail = (f: string, msg: string) => errors.push(`${f}: ${msg}`);

  const settingsFile = await readFile(path.join(root, 'content/settings.yaml'), 'utf8').catch(() => '');
  const settings = settingsFile ? YAML.parse(settingsFile) : {};
  const siteName: string = settings.name ?? 'Washington Today';
  const siteNameAr: string = settings.nameAr ?? siteName;

  const categories = Category.array().parse(YAML.parse(await readFile(path.join(root, 'content/categories.yaml'), 'utf8')));
  const catBySlug = new Map(categories.map((c) => [c.slug, c]));

  const authors: z.infer<typeof Author>[] = [];
  for (const { file, src } of await readDir(path.join(root, 'content/authors'), '.yaml')) {
    const r = Author.safeParse(YAML.parse(src));
    if (r.success) authors.push(r.data);
    else fail(file, z.prettifyError(r.error));
  }
  const authorBySlug = new Map(authors.map((a) => [a.slug, a]));

  const companies: (z.infer<typeof Company> & { overview_html?: string; overview_html_ar?: string })[] = [];
  for (const { file, src } of await readDir(path.join(root, 'content/companies'), '.yaml')) {
    const r = Company.safeParse(YAML.parse(src));
    if (!r.success) { fail(file, z.prettifyError(r.error)); continue; }
    companies.push({
      ...r.data,
      overview_html: r.data.overview ? renderMarkdown(r.data.overview).html : undefined,
      overview_html_ar: r.data.overview_ar ? renderMarkdown(r.data.overview_ar).html : undefined,
    });
  }
  const companyBySlug = new Map(companies.map((c) => [c.slug, c]));

  type ArticleOut = z.infer<typeof Article> & { html: string; text: string; id: string; translation_group_id: string; cover_generated?: string };
  const articles: ArticleOut[] = [];
  await mkdir(path.join(root, 'public/images/covers'), { recursive: true });
  for (const { file, src } of await readDir(path.join(root, 'content/articles'), '.md')) {
    let parsed;
    try { parsed = parseFrontMatter(src); } catch (e) { fail(file, (e as Error).message); continue; }
    const r = Article.safeParse(parsed.data);
    if (!r.success) { fail(file, z.prettifyError(r.error)); continue; }
    const a = r.data;
    // Arabic versions sit beside the English file as <slug>.ar.md.
    const isArFile = file.endsWith('.ar.md');
    if (a.slug !== file.replace(/(\.ar)?\.md$/, '')) fail(file, `slug "${a.slug}" does not match file name`);
    if (isArFile && a.locale !== 'ar') fail(file, 'file is named .ar.md but locale is not "ar"');
    if (!isArFile && a.locale === 'ar') fail(file, 'Arabic articles must be named <slug>.ar.md');
    if (!catBySlug.has(a.category)) fail(file, `unknown category "${a.category}"`);
    for (const au of a.authors) if (!authorBySlug.has(au)) fail(file, `unknown author "${au}"`);
    for (const co of a.companies) if (!companyBySlug.has(co)) fail(file, `unknown company "${co}"`);
    if (a.companies.some((co) => companyBySlug.get(co)?.is_affiliated) && a.disclosure === 'none') fail(file, 'affiliated company mentioned but disclosure is "none"');
    if (a.kind !== 'opinion' && a.sources.length === 0) fail(file, 'at least one source is required');
    if (a.locale === 'ar' && !a.translation_of) fail(file, 'Arabic articles must name translation_of');
    // Reviews: score + verdict are mandatory; nothing else may carry a score.
    if (a.kind === 'review') {
      if (a.review_score === undefined) fail(file, 'kind "review" requires review_score (0–10, one decimal, e.g. 8.5)');
      if (!a.review_verdict?.trim()) fail(file, 'kind "review" requires review_verdict (one line, max 140 characters)');
      if (a.review_pros.length === 0 || a.review_cons.length === 0) console.warn(`warning: ${file} is a review without review_pros or review_cons; the pros/cons columns will be empty`);
    } else {
      if (a.review_score !== undefined) fail(file, `review_score is only allowed on kind "review" (this article is "${a.kind}")`);
      if (a.review_verdict !== undefined) fail(file, `review_verdict is only allowed on kind "review" (this article is "${a.kind}")`);
      if (a.review_pros.length || a.review_cons.length) fail(file, `review_pros/review_cons are only allowed on kind "review" (this article is "${a.kind}")`);
    }
    if (a.review_score !== undefined && Math.round(a.review_score * 10) !== a.review_score * 10) fail(file, `review_score must have at most one decimal (got ${a.review_score})`);
    if (a.is_sample && a.status === 'published') fail(file, 'sample content (is_sample: true) must not be published');
    if (!a.is_sample && (a.slug.startsWith('sample-') || a.tags.includes('sample-content'))) console.warn(`warning: ${file} looks like sample content but is_sample is not true; the page will not show the sample notice`);
    const { html, text } = renderMarkdown(parsed.body);
    if (wordCount(text) < 250) fail(file, `body too short (${wordCount(text)} words)`);
    const groupKey = a.locale === 'ar' && a.translation_of ? a.translation_of : a.slug;
    const out: ArticleOut = { ...a, html, text, id: stableId('article', `${a.locale}:${a.slug}`), translation_group_id: stableId('group', groupKey) };
    if (!a.cover) {
      const cat = catBySlug.get(a.category);
      const svg = typographicCover({
        title: a.title, kicker: a.kicker ?? (a.kind.replace('_', ' ')), locale: a.locale, seed: a.slug, siteName: a.locale === 'ar' ? siteNameAr : siteName,
        category: (a.locale === 'ar' ? cat?.name_ar : cat?.name) ?? a.category, categorySlug: a.category,
      });
      const rel = `/images/covers/${a.locale}-${a.slug}.svg`;
      await writeFile(path.join(root, 'public', rel), svg);
      out.cover_generated = rel;
    }
    articles.push(out);
  }
  // Translation targets must exist.
  for (const a of articles) {
    if (a.translation_of && !articles.some((b) => b.locale === 'en' && b.slug === a.translation_of)) fail(`${a.slug}.md`, `translation_of "${a.translation_of}" not found`);
  }
  const dupes = articles.map((a) => `${a.locale}:${a.slug}`).filter((k, i, arr) => arr.indexOf(k) !== i);
  for (const d of dupes) fail(d, 'duplicate slug');

  const pages: (z.infer<typeof Page> & { html: string })[] = [];
  for (const { file, src } of await readDir(path.join(root, 'content/pages'), '.md')) {
    let parsed;
    try { parsed = parseFrontMatter(src); } catch (e) { fail(file, (e as Error).message); continue; }
    const r = Page.safeParse(parsed.data);
    if (!r.success) { fail(file, z.prettifyError(r.error)); continue; }
    pages.push({ ...r.data, html: renderMarkdown(parsed.body).html });
  }

  const reviewsSrc = await readFile(path.join(root, 'content/reviews.yaml'), 'utf8').catch(() => '[]');
  const reviewsParsed = Review.array().safeParse(YAML.parse(reviewsSrc) ?? []);
  const reviews = reviewsParsed.success ? reviewsParsed.data : (fail('reviews.yaml', z.prettifyError(reviewsParsed.error)), []);
  for (const rv of reviews) {
    if (!rv.consent_on_file) fail('reviews.yaml', `review by "${rv.author_name}" has no consent on file; it will not be seeded`);
  }

  const newsletters: (z.infer<typeof Newsletter> & { html: string })[] = [];
  for (const { file, src } of await readDir(path.join(root, 'content/newsletters'), '.md')) {
    let parsed;
    try { parsed = parseFrontMatter(src); } catch (e) { fail(file, (e as Error).message); continue; }
    const r = Newsletter.safeParse(parsed.data);
    if (!r.success) { fail(file, z.prettifyError(r.error)); continue; }
    newsletters.push({ ...r.data, html: renderMarkdown(parsed.body).html });
  }

  if (errors.length) {
    console.error(`\nContent build failed with ${errors.length} problem(s):\n- ${errors.join('\n- ')}\n`);
    process.exit(1);
  }

  // -------------------------------------------------------------------------
  // content.json
  // -------------------------------------------------------------------------
  // Tag display names come from content/tags.yaml; a tag missing there gets a
  // name derived from its slug and no Arabic name.
  const TagName = z.object({ slug: z.string(), name: z.string(), name_ar: z.string().optional() });
  const tagNames = new Map(TagName.array().parse(YAML.parse(await readFile(path.join(root, 'content/tags.yaml'), 'utf8'))).map((t) => [t.slug, t]));
  const tagSet = new Map<string, { slug: string; name: string; nameAr: string | null }>();
  for (const a of articles)
    for (const t of a.tags)
      if (!tagSet.has(t)) {
        const known = tagNames.get(t);
        tagSet.set(t, { slug: t, name: known?.name ?? t.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), nameAr: known?.name_ar ?? null });
      }

  const toMedia = (m: z.infer<typeof Media> | null | undefined) =>
    m ? { url: m.src, alt: m.alt, altAr: m.alt_ar ?? null, caption: m.caption ?? null, credit: m.credit, creditUrl: m.credit_url ?? null, license: m.license ?? null, width: m.width ?? null, height: m.height ?? null } : null;

  const authorsOut = authors.map((a) => ({
    id: stableId('author', a.slug), slug: a.slug, name: a.name, nameAr: a.name_ar ?? null, title: a.title ?? null, titleAr: a.title_ar ?? null,
    avatarUrl: a.avatar?.src ?? null, bio: a.bio ?? null, bioAr: a.bio_ar ?? null, links: a.links, isStaff: a.is_staff, emailPublic: a.email_public ?? null,
  }));
  const companiesOut = companies.map((c) => ({
    id: stableId('company', c.slug), slug: c.slug, name: c.name, nameAr: c.name_ar ?? null, kind: c.kind, status: c.status, parentSlug: c.parent ?? null,
    tagline: c.tagline ?? null, taglineAr: c.tagline_ar ?? null, overviewHtml: c.overview_html ?? null, overviewHtmlAr: c.overview_html_ar ?? null,
    industry: c.industry ?? null, specialization: c.specialization ?? null, headquarters: c.headquarters ?? null, foundedYear: c.founded_year ?? null,
    websiteUrl: c.website_url || null, logo: toMedia(c.logo), cover: toMedia(c.cover), isAffiliated: c.is_affiliated, isFeatured: c.is_featured, sortOrder: c.sort_order,
    links: c.links.map((l) => ({ platform: l.platform, url: l.url, label: l.label ?? null, isVerified: l.is_verified })),
    updates: c.updates.map((u) => ({ title: u.title, titleAr: u.title_ar ?? null, bodyHtml: u.body ? renderMarkdown(u.body).html : null, kind: u.kind, linkUrl: u.link_url ?? null, occurredOn: u.occurred_on })),
    achievements: c.achievements.filter((x) => x.is_verified).map((x) => ({ title: x.title, titleAr: x.title_ar ?? null, description: x.description ?? null, achievedOn: x.achieved_on ?? null, evidenceUrl: x.evidence_url ?? null, isVerified: x.is_verified })),
    gallery: c.gallery.map((g) => toMedia(g)!), seoTitle: c.seo_title ?? null, seoDescription: c.seo_description ?? null,
  }));
  const categoriesOut = categories.map((c) => ({
    id: stableId('category', c.slug), slug: c.slug, name: c.name, nameAr: c.name_ar ?? null, description: c.description ?? null, descriptionAr: c.description_ar ?? null,
    sortOrder: c.sort_order, showInNav: c.show_in_nav, showOnHome: c.show_on_home, seoTitle: c.seo_title ?? null, seoDescription: c.seo_description ?? null,
  }));
  const articlesOut = articles.map((a) => {
    const cat = catBySlug.get(a.category)!;
    const cover = a.cover ? toMedia(a.cover) : { url: a.cover_generated!, alt: a.title, altAr: null, caption: null, credit: siteName, creditUrl: null, license: 'Publication artwork', width: 1600, height: 900 };
    return {
      id: a.id, locale: a.locale, translationGroupId: a.translation_group_id, slug: a.slug, kicker: a.kicker ?? null, title: a.title, subtitle: a.subtitle ?? null,
      excerpt: a.excerpt, kind: a.kind, disclosure: a.disclosure, disclosureNote: a.disclosure_note ?? null, isFeatured: a.is_featured, isEditorsPick: a.is_editors_pick,
      isBreaking: false, readingMinutes: Math.max(1, Math.ceil(wordCount(a.text) / 220)), publishedAt: a.published_at.toISOString(), updatedAt: a.published_at.toISOString(),
      // Summary-level review/sample fields (also carried by ArticleSummary).
      reviewScore: a.review_score ?? null, reviewVerdict: a.review_verdict ?? null, isSample: a.is_sample,
      // Full-article review fields.
      reviewPros: a.review_pros, reviewCons: a.review_cons,
      category: { slug: cat.slug, name: cat.name, nameAr: cat.name_ar ?? null }, cover,
      authors: a.authors.map((s) => { const au = authorBySlug.get(s)!; return { id: stableId('author', s), slug: s, name: au.name, nameAr: au.name_ar ?? null, title: au.title ?? null, titleAr: au.title_ar ?? null, avatarUrl: au.avatar?.src ?? null }; }),
      tags: a.tags.map((t) => ({ slug: t, name: tagSet.get(t)!.name, nameAr: tagSet.get(t)!.nameAr })),
      companies: a.companies.map((s) => { const co = companyBySlug.get(s)!; return { slug: s, name: co.name, isAffiliated: co.is_affiliated }; }),
      viewCount: 120 + (parseInt(a.id.slice(0, 4), 16) % 900), // deterministic placeholder readership for previews only
      bodyHtml: a.html, wordCount: wordCount(a.text), sources: a.sources, keyFacts: a.key_facts, seoTitle: a.seo_title ?? null, seoDescription: a.seo_description ?? null,
      canonicalUrl: null, noindex: false, lastCorrectedAt: null, corrections: [], translations: [], related: [], status: a.status,
    };
  });

  const bundle = {
    generatedAt: new Date().toISOString(),
    settings: { ...settings },
    menus: settings.menus ?? {},
    socialAccounts: settings.social_accounts ?? [],
    categories: categoriesOut, tags: [...tagSet.values()], authors: authorsOut, companies: companiesOut,
    articles: articlesOut,
    reviews: reviews.filter((r) => r.consent_on_file).map((r) => ({
      id: r.id ?? stableId('review', `${r.author_name}:${r.body.slice(0, 40)}`), kind: r.kind, locale: r.locale, companySlug: r.company ?? null,
      companyName: r.company ? companyBySlug.get(r.company)?.name ?? null : null, articleSlug: r.article ?? null, headline: r.headline ?? null, body: r.body,
      rating: r.rating ?? null, authorName: r.author_name, authorTitle: r.author_title ?? null, authorOrganization: r.author_organization ?? null, authorPhotoUrl: null,
      externalUrl: r.external_url ?? null, externalOutlet: r.external_outlet ?? null, isVerified: r.is_verified, publishedAt: r.published_at.toISOString(), isFeatured: r.is_featured,
    })),
    pages: pages.map((p) => ({ slug: p.slug, locale: p.locale, title: p.title, subtitle: p.subtitle ?? null, bodyHtml: p.html, seoTitle: p.seo_title ?? null, seoDescription: p.seo_description ?? null, showInFooter: p.show_in_footer, sortOrder: p.sort_order, updatedAt: new Date().toISOString() })),
    socialPosts: settings.social_posts ?? [],
    redirects: settings.redirects ?? [],
    newsletterIssues: newsletters.map((n) => ({ slug: n.slug, locale: n.locale, subject: n.subject, preheader: n.preheader ?? null, sentAt: n.sent_at.toISOString(), bodyHtml: n.html, articles: n.articles, status: n.status })),
  };
  await mkdir(path.join(root, 'content/generated'), { recursive: true });
  await writeFile(path.join(root, 'content/generated/content.json'), JSON.stringify(bundle, null, 1));

  // -------------------------------------------------------------------------
  // seed.sql
  // -------------------------------------------------------------------------
  const lines: string[] = [
    '-- Generated by scripts/build-seed.ts. Do not edit by hand; edit content/ and rebuild.',
    `-- Built ${new Date().toISOString()}${PUBLISH ? ' with --publish' : ' (all articles imported as draft)'}`,
    'begin;',
  ];
  for (const c of categories) {
    lines.push(`insert into public.categories (id, slug, name, name_ar, description, description_ar, sort_order, show_in_nav, show_on_home, seo_title, seo_description) values (${sql(stableId('category', c.slug))}, ${sql(c.slug)}, ${sql(c.name)}, ${sql(c.name_ar)}, ${sql(c.description)}, ${sql(c.description_ar)}, ${c.sort_order}, ${c.show_in_nav}, ${c.show_on_home}, ${sql(c.seo_title)}, ${sql(c.seo_description)}) on conflict (slug) do update set name = excluded.name, name_ar = excluded.name_ar, description = excluded.description, description_ar = excluded.description_ar, sort_order = excluded.sort_order, show_in_nav = excluded.show_in_nav, show_on_home = excluded.show_on_home;`);
  }
  for (const t of tagSet.values()) {
    lines.push(`insert into public.tags (id, slug, name, name_ar) values (${sql(stableId('tag', t.slug))}, ${sql(t.slug)}, ${sql(t.name)}, ${sql(t.nameAr)}) on conflict (slug) do update set name = excluded.name, name_ar = excluded.name_ar;`);
  }
  const mediaIds = new Map<string, string>();
  const ensureMedia = (m: z.infer<typeof Media> | { src: string; alt: string; credit: string; license?: string; caption?: string }, kind = 'image') => {
    if (mediaIds.has(m.src)) return mediaIds.get(m.src)!;
    const id = stableId('media', m.src);
    mediaIds.set(m.src, id);
    const p = m.src.replace(/^\//, '');
    lines.push(`insert into public.media (id, kind, bucket, path, url, alt, alt_ar, caption, credit, credit_url, license, width, height) values (${sql(id)}, ${sql(kind)}, 'seed', ${sql(p)}, ${sql(m.src)}, ${sql(m.alt)}, ${sql('alt_ar' in m ? m.alt_ar : null)}, ${sql(m.caption)}, ${sql(m.credit)}, ${sql('credit_url' in m ? m.credit_url : null)}, ${sql(m.license)}, ${sql('width' in m ? m.width : null)}, ${sql('height' in m ? m.height : null)}) on conflict (bucket, path) do update set alt = excluded.alt, caption = excluded.caption, credit = excluded.credit;`);
    return id;
  };
  for (const a of authors) {
    const avatar = a.avatar ? ensureMedia(a.avatar) : null;
    lines.push(`insert into public.authors (id, slug, name, name_ar, title, title_ar, bio, bio_ar, avatar_media_id, email_public, links, is_staff, is_public, sort_order) values (${sql(stableId('author', a.slug))}, ${sql(a.slug)}, ${sql(a.name)}, ${sql(a.name_ar)}, ${sql(a.title)}, ${sql(a.title_ar)}, ${sql(a.bio)}, ${sql(a.bio_ar)}, ${sql(avatar)}, ${sql(a.email_public)}, ${jsonb(a.links)}, ${a.is_staff}, ${a.is_public}, ${a.sort_order}) on conflict (slug) do update set name = excluded.name, title = excluded.title, bio = excluded.bio, bio_ar = excluded.bio_ar, links = excluded.links;`);
  }
  // Companies: parents first.
  const ordered = [...companies].sort((x, y) => (x.parent ? 1 : 0) - (y.parent ? 1 : 0));
  for (const c of ordered) {
    const logo = c.logo ? ensureMedia(c.logo) : null;
    const cover = c.cover ? ensureMedia(c.cover) : null;
    lines.push(`insert into public.companies (id, slug, name, name_ar, kind, status, parent_id, tagline, tagline_ar, overview_html, overview_html_ar, industry, specialization, headquarters, founded_year, website_url, logo_media_id, cover_media_id, is_affiliated, is_featured, is_public, sort_order, seo_title, seo_description) values (${sql(stableId('company', c.slug))}, ${sql(c.slug)}, ${sql(c.name)}, ${sql(c.name_ar)}, ${sql(c.kind)}, ${sql(c.status)}, ${sql(c.parent ? stableId('company', c.parent) : null)}, ${sql(c.tagline)}, ${sql(c.tagline_ar)}, ${sql(c.overview_html)}, ${sql(c.overview_html_ar)}, ${sql(c.industry)}, ${sql(c.specialization)}, ${sql(c.headquarters)}, ${sql(c.founded_year)}, ${sql(c.website_url || null)}, ${sql(logo)}, ${sql(cover)}, ${c.is_affiliated}, ${c.is_featured}, true, ${c.sort_order}, ${sql(c.seo_title)}, ${sql(c.seo_description)}) on conflict (slug) do update set name = excluded.name, kind = excluded.kind, status = excluded.status, tagline = excluded.tagline, overview_html = excluded.overview_html, overview_html_ar = excluded.overview_html_ar, website_url = excluded.website_url, is_featured = excluded.is_featured;`);
    const cid = stableId('company', c.slug);
    lines.push(`delete from public.company_links where company_id = ${sql(cid)};`);
    c.links.forEach((l, i) => lines.push(`insert into public.company_links (company_id, platform, url, label, is_verified, sort_order) values (${sql(cid)}, ${sql(l.platform)}, ${sql(l.url)}, ${sql(l.label)}, ${l.is_verified}, ${(i + 1) * 10});`));
    lines.push(`delete from public.company_updates where company_id = ${sql(cid)};`);
    for (const u of c.updates) lines.push(`insert into public.company_updates (company_id, title, title_ar, body_html, kind, link_url, occurred_on) values (${sql(cid)}, ${sql(u.title)}, ${sql(u.title_ar)}, ${sql(u.body ? renderMarkdown(u.body).html : null)}, ${sql(u.kind)}, ${sql(u.link_url)}, ${sql(u.occurred_on)});`);
    lines.push(`delete from public.company_achievements where company_id = ${sql(cid)};`);
    for (const x of c.achievements) lines.push(`insert into public.company_achievements (company_id, title, title_ar, description, achieved_on, evidence_url, is_verified) values (${sql(cid)}, ${sql(x.title)}, ${sql(x.title_ar)}, ${sql(x.description)}, ${sql(x.achieved_on)}, ${sql(x.evidence_url)}, ${x.is_verified});`);
    lines.push(`delete from public.company_gallery where company_id = ${sql(cid)};`);
    c.gallery.forEach((g, i) => lines.push(`insert into public.company_gallery (company_id, media_id, caption, sort_order) values (${sql(cid)}, ${sql(ensureMedia(g))}, ${sql(g.caption)}, ${(i + 1) * 10});`));
  }
  for (const a of articles) {
    const cover = a.cover ? ensureMedia(a.cover) : ensureMedia({ src: a.cover_generated!, alt: a.title, credit: siteName, license: 'Publication artwork' });
    const status = PUBLISH ? a.status : 'draft';
    const publishedAt = status === 'published' ? a.published_at : null;
    lines.push(`insert into public.articles (id, locale, translation_group_id, slug, kicker, title, subtitle, excerpt, body_html, body_text, cover_media_id, cover_caption, cover_credit, category_id, kind, status, disclosure, disclosure_note, is_featured, is_editors_pick, sources, key_facts, seo_title, seo_description, review_score, review_verdict, review_pros, review_cons, is_sample, published_at, created_at) values (${sql(a.id)}, ${sql(a.locale)}, ${sql(a.translation_group_id)}, ${sql(a.slug)}, ${sql(a.kicker)}, ${sql(a.title)}, ${sql(a.subtitle)}, ${sql(a.excerpt)}, ${sql(a.html)}, ${sql(a.text)}, ${sql(cover)}, ${sql(a.cover?.caption)}, ${sql(a.cover?.credit)}, ${sql(stableId('category', a.category))}, ${sql(a.kind)}, ${sql(status)}, ${sql(a.disclosure)}, ${sql(a.disclosure_note)}, ${a.is_featured}, ${a.is_editors_pick}, ${jsonb(a.sources)}, ${jsonb(a.key_facts)}, ${sql(a.seo_title)}, ${sql(a.seo_description)}, ${sql(a.review_score ?? null)}, ${sql(a.review_verdict ?? null)}, ${jsonb(a.review_pros)}, ${jsonb(a.review_cons)}, ${a.is_sample}, ${sql(publishedAt)}, ${sql(a.published_at)}) on conflict (locale, slug) do update set title = excluded.title, subtitle = excluded.subtitle, excerpt = excluded.excerpt, body_html = excluded.body_html, body_text = excluded.body_text, kicker = excluded.kicker, sources = excluded.sources, key_facts = excluded.key_facts, cover_media_id = excluded.cover_media_id, cover_caption = excluded.cover_caption, cover_credit = excluded.cover_credit, category_id = excluded.category_id, kind = excluded.kind, disclosure = excluded.disclosure, disclosure_note = excluded.disclosure_note, review_score = excluded.review_score, review_verdict = excluded.review_verdict, review_pros = excluded.review_pros, review_cons = excluded.review_cons, is_sample = excluded.is_sample;`);
    lines.push(`delete from public.article_authors where article_id = ${sql(a.id)};`);
    a.authors.forEach((s, i) => lines.push(`insert into public.article_authors (article_id, author_id, position) values (${sql(a.id)}, ${sql(stableId('author', s))}, ${i});`));
    lines.push(`delete from public.article_tags where article_id = ${sql(a.id)};`);
    for (const t of a.tags) lines.push(`insert into public.article_tags (article_id, tag_id) values (${sql(a.id)}, ${sql(stableId('tag', t))});`);
    lines.push(`delete from public.article_companies where article_id = ${sql(a.id)};`);
    for (const c of a.companies) lines.push(`insert into public.article_companies (article_id, company_id) values (${sql(a.id)}, ${sql(stableId('company', c))});`);
    if (a.review_notes) lines.push(`insert into public.editorial_events (article_id, event, note) values (${sql(a.id)}, 'note', ${sql(`Seed review notes:\n${a.review_notes}`)});`);
  }
  for (const p of pages) {
    lines.push(`insert into public.pages (id, slug, locale, title, subtitle, body_html, status, seo_title, seo_description, show_in_footer, sort_order) values (${sql(stableId('page', `${p.locale}:${p.slug}`))}, ${sql(p.slug)}, ${sql(p.locale)}, ${sql(p.title)}, ${sql(p.subtitle)}, ${sql(p.html)}, ${sql(p.status)}, ${sql(p.seo_title)}, ${sql(p.seo_description)}, ${p.show_in_footer}, ${p.sort_order}) on conflict (locale, slug) do update set title = excluded.title, subtitle = excluded.subtitle, body_html = excluded.body_html, show_in_footer = excluded.show_in_footer, sort_order = excluded.sort_order;`);
  }
  for (const n of newsletters) {
    lines.push(`insert into public.newsletter_issues (id, slug, locale, subject, preheader, body_html, article_ids, status, sent_at) values (${sql(stableId('issue', n.slug))}, ${sql(n.slug)}, ${sql(n.locale)}, ${sql(n.subject)}, ${sql(n.preheader)}, ${sql(n.html)}, array[${n.articles.map((s) => sql(stableId('article', `en:${s}`))).join(', ')}]::uuid[], ${sql(PUBLISH ? n.status : 'draft')}, ${sql(PUBLISH && n.status === 'sent' ? n.sent_at : null)}) on conflict (slug) do update set subject = excluded.subject, preheader = excluded.preheader, body_html = excluded.body_html, article_ids = excluded.article_ids;`);
  }
  for (const [key, value] of Object.entries(settings)) {
    if (['menus', 'social_accounts', 'social_posts', 'redirects'].includes(key)) continue;
    lines.push(`insert into public.site_settings (key, value) values (${sql(`site.${key}`)}, ${jsonb(value)}) on conflict (key) do nothing;`);
  }
  for (const [location, items] of Object.entries(settings.menus ?? {})) {
    lines.push(`insert into public.menus (location, items) values (${sql(location)}, ${jsonb(items)}) on conflict (location) do update set items = excluded.items;`);
  }
  for (const s of settings.social_accounts ?? []) {
    lines.push(`insert into public.social_accounts (id, platform, handle, url, label, show_in_header, show_in_footer, sort_order) values (${sql(stableId('social', s.url))}, ${sql(s.platform)}, ${sql(s.handle)}, ${sql(s.url)}, ${sql(s.label)}, ${!!s.showInHeader}, ${s.showInFooter !== false}, ${s.sort_order ?? 100}) on conflict (id) do update set url = excluded.url, handle = excluded.handle;`);
  }
  for (const r of settings.redirects ?? []) {
    lines.push(`insert into public.redirects (from_path, to_path, status_code) values (${sql(r.from)}, ${sql(r.to)}, ${r.status ?? 301}) on conflict (from_path) do update set to_path = excluded.to_path;`);
  }
  lines.push('commit;');
  await writeFile(path.join(root, 'supabase/seed.sql'), lines.join('\n') + '\n');

  console.log(`content:build OK — ${articles.length} articles (${articles.filter((a) => a.locale === 'ar').length} ar), ${companies.length} companies, ${authors.length} authors, ${pages.length} pages, ${reviews.filter((r) => r.consent_on_file).length} reviews, ${newsletters.length} newsletters${PUBLISH ? '' : ' (seed.sql: drafts only)'}`);
  void randomUUID;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
