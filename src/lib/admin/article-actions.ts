'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import sanitizeHtml from 'sanitize-html';
import { requireStaff, logActivity, atLeast } from '@/lib/admin/session';
import { slugify, stripHtml } from '@/lib/utils';

export const ARTICLE_KINDS = ['news', 'feature', 'analysis', 'explainer', 'interview', 'opinion', 'customer_story', 'company_news', 'product_update', 'event', 'review'] as const;
export const DISCLOSURES = ['none', 'owned', 'sponsored', 'affiliate', 'partner'] as const;

const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'h2', 'h3', 'h4', 'iframe', 'u', 's', 'span']),
  allowedAttributes: {
    a: ['href', 'name', 'target', 'rel', 'title'],
    img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
    iframe: ['src', 'width', 'height', 'allow', 'allowfullscreen', 'title', 'frameborder'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan'],
    span: ['dir', 'lang'],
    '*': ['dir', 'lang'],
  },
  allowedIframeHostnames: ['www.youtube-nocookie.com', 'www.youtube.com', 'player.vimeo.com'],
  allowedSchemes: ['http', 'https', 'mailto'],
  transformTags: { a: sanitizeHtml.simpleTransform('a', { rel: 'noopener' }, true) },
};

export async function sanitizeBody(html: string): Promise<string> {
  return sanitizeHtml(html, sanitizeOptions);
}

const articleSchema = z.object({
  id: z.string().uuid().optional().or(z.literal('')),
  locale: z.enum(['en', 'ar']),
  translationGroupId: z.string().uuid().optional().or(z.literal('')),
  slug: z.string().max(140).optional(),
  kicker: z.string().max(80).optional(),
  title: z.string().min(3).max(200),
  subtitle: z.string().max(300).optional(),
  excerpt: z.string().max(400).optional(),
  bodyHtml: z.string().max(400_000),
  bodyJson: z.string().optional(),
  coverMediaId: z.string().uuid().optional().or(z.literal('')),
  coverCaption: z.string().max(300).optional(),
  coverCredit: z.string().max(200).optional(),
  categoryId: z.string().uuid().optional().or(z.literal('')),
  kind: z.enum(ARTICLE_KINDS),
  disclosure: z.enum(DISCLOSURES),
  disclosureNote: z.string().max(500).optional(),
  isFeatured: z.coerce.boolean().optional(),
  isEditorsPick: z.coerce.boolean().optional(),
  isBreaking: z.coerce.boolean().optional(),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(170).optional(),
  canonicalUrl: z.string().url().optional().or(z.literal('')),
  noindex: z.coerce.boolean().optional(),
  sources: z.string().optional(),
  keyFacts: z.string().optional(),
  // Editorial product reviews (kind "review"): score 0–10 with one decimal,
  // one-line verdict, pros/cons one per line. Demonstration content: isSample.
  reviewScore: z.string().max(5).optional(),
  reviewVerdict: z.string().max(140).optional(),
  reviewPros: z.string().max(4000).optional(),
  reviewCons: z.string().max(4000).optional(),
  isSample: z.coerce.boolean().optional(),
  authorIds: z.array(z.string().uuid()).default([]),
  tagIds: z.array(z.string().uuid()).default([]),
  companyIds: z.array(z.string().uuid()).default([]),
  publishedAt: z.string().optional(),
});

export type ArticleInput = z.infer<typeof articleSchema>;

export async function saveArticle(input: ArticleInput): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const parsed = articleSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
  const d = parsed.data;
  const { user, supabase } = await requireStaff('contributor');
  const bodyHtml = sanitizeHtml(d.bodyHtml, sanitizeOptions);
  const bodyText = stripHtml(bodyHtml);
  let sources: unknown = [];
  let keyFacts: unknown = [];
  try {
    sources = d.sources ? JSON.parse(d.sources) : [];
    keyFacts = d.keyFacts ? JSON.parse(d.keyFacts) : [];
  } catch {
    return { ok: false, error: 'Sources or key facts are not valid JSON.' };
  }
  // Review fields are only stored on reviews; a review must carry a score.
  const isReview = d.kind === 'review';
  const reviewScore = isReview && d.reviewScore?.trim() ? Math.round(Number(d.reviewScore) * 10) / 10 : null;
  if (isReview && (reviewScore == null || Number.isNaN(reviewScore) || reviewScore < 0 || reviewScore > 10)) return { ok: false, error: 'A review needs a score between 0 and 10 (one decimal).' };
  if (isReview && !d.reviewVerdict?.trim()) return { ok: false, error: 'A review needs a one-line verdict.' };
  const lines = (v: string | undefined) => (v ?? '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
  const row = {
    locale: d.locale,
    slug: d.slug?.trim() ? slugify(d.slug) : slugify(d.title),
    kicker: d.kicker || null,
    title: d.title.trim(),
    subtitle: d.subtitle || null,
    excerpt: d.excerpt || null,
    body_html: bodyHtml,
    body_text: bodyText,
    body_json: d.bodyJson ? JSON.parse(d.bodyJson) : null,
    cover_media_id: d.coverMediaId || null,
    cover_caption: d.coverCaption || null,
    cover_credit: d.coverCredit || null,
    category_id: d.categoryId || null,
    kind: d.kind,
    disclosure: d.disclosure,
    disclosure_note: d.disclosureNote || null,
    is_featured: Boolean(d.isFeatured),
    is_editors_pick: Boolean(d.isEditorsPick),
    is_breaking: Boolean(d.isBreaking),
    seo_title: d.seoTitle || null,
    seo_description: d.seoDescription || null,
    canonical_url: d.canonicalUrl || null,
    noindex: Boolean(d.noindex),
    sources,
    key_facts: keyFacts,
    review_score: reviewScore,
    review_verdict: isReview ? d.reviewVerdict!.trim() : null,
    review_pros: isReview ? lines(d.reviewPros) : [],
    review_cons: isReview ? lines(d.reviewCons) : [],
    is_sample: Boolean(d.isSample),
    updated_by: user.id,
    ...(d.translationGroupId ? { translation_group_id: d.translationGroupId } : {}),
    ...(d.publishedAt && atLeast(user.role, 'editor') ? { published_at: new Date(d.publishedAt).toISOString() } : {}),
  };
  let id = d.id || '';
  if (id) {
    const { error } = await supabase.from('articles').update(row).eq('id', id);
    if (error) return { ok: false, error: error.message };
  } else {
    const { data, error } = await supabase
      .from('articles')
      .insert({ ...row, status: 'draft', created_by: user.id })
      .select('id')
      .single();
    if (error) return { ok: false, error: error.message };
    id = data.id;
  }
  // Relations: replace sets. Position preserved from the order submitted.
  await supabase.from('article_authors').delete().eq('article_id', id);
  if (d.authorIds.length) await supabase.from('article_authors').insert(d.authorIds.map((author_id, position) => ({ article_id: id, author_id, position })));
  await supabase.from('article_tags').delete().eq('article_id', id);
  if (d.tagIds.length) await supabase.from('article_tags').insert(d.tagIds.map((tag_id) => ({ article_id: id, tag_id })));
  await supabase.from('article_companies').delete().eq('article_id', id);
  if (d.companyIds.length) await supabase.from('article_companies').insert(d.companyIds.map((company_id) => ({ article_id: id, company_id })));
  await logActivity(supabase, { action: d.id ? 'update' : 'create', entityType: 'article', entityId: id, summary: row.title });
  revalidatePath('/', 'layout');
  return { ok: true, id };
}

const transitionSchema = z.object({
  id: z.string().uuid(),
  action: z.enum(['submit', 'request_changes', 'approve', 'publish', 'schedule', 'unpublish', 'restore', 'archive']),
  note: z.string().max(2000).optional(),
  scheduledFor: z.string().optional(),
});

/**
 * Workflow: draft → in_review → (changes_requested | approved) → scheduled|published → archived.
 * Contributors/writers may submit; editors do the rest. RLS enforces the same
 * rules in the database, so this is defence in depth, not the only check.
 */
export async function transitionArticle(input: z.infer<typeof transitionSchema>): Promise<{ ok: true } | { ok: false; error: string }> {
  const parsed = transitionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'Invalid request' };
  const { id, action, note, scheduledFor } = parsed.data;
  const min = action === 'submit' ? 'contributor' : 'editor';
  const { user, supabase } = await requireStaff(min);
  const { data: current } = await supabase.from('articles').select('status, published_at, title').eq('id', id).single();
  if (!current) return { ok: false, error: 'Article not found' };
  const patch: Record<string, unknown> = { updated_by: user.id };
  switch (action) {
    case 'submit':
      patch.status = 'in_review';
      break;
    case 'request_changes':
      patch.status = 'changes_requested';
      break;
    case 'approve':
      patch.status = 'approved';
      break;
    case 'publish':
      patch.status = 'published';
      patch.published_at = current.published_at ?? new Date().toISOString();
      patch.scheduled_for = null;
      break;
    case 'schedule': {
      const when = scheduledFor ? new Date(scheduledFor) : null;
      if (!when || Number.isNaN(when.getTime()) || when.getTime() < Date.now()) return { ok: false, error: 'Pick a future date and time.' };
      patch.status = 'scheduled';
      patch.scheduled_for = when.toISOString();
      patch.published_at = when.toISOString();
      break;
    }
    case 'unpublish':
    case 'archive':
      patch.status = 'archived';
      break;
    case 'restore':
      patch.status = 'draft';
      break;
  }
  const { error } = await supabase.from('articles').update(patch).eq('id', id);
  if (error) return { ok: false, error: error.message };
  if (note) await supabase.from('editorial_events').insert({ article_id: id, event: 'note', note, actor_id: user.id, from_status: current.status, to_status: patch.status });
  await logActivity(supabase, { action, entityType: 'article', entityId: id, summary: current.title });
  revalidatePath('/', 'layout');
  return { ok: true };
}

export async function addCorrection(formData: FormData) {
  const { user, supabase } = await requireStaff('editor');
  const id = String(formData.get('id') ?? '');
  const note = String(formData.get('note') ?? '').trim();
  const noteAr = String(formData.get('note_ar') ?? '').trim();
  if (!id || note.length < 5) return;
  await supabase.from('corrections').insert({ article_id: id, note, note_ar: noteAr || null, created_by: user.id });
  await supabase.from('articles').update({ last_corrected_at: new Date().toISOString(), updated_by: user.id }).eq('id', id);
  await logActivity(supabase, { action: 'correction', entityType: 'article', entityId: id, summary: note.slice(0, 120) });
  revalidatePath('/', 'layout');
  redirect(`/admin/articles/${id}?saved=correction`);
}

export async function deleteArticle(formData: FormData) {
  const { supabase } = await requireStaff('admin');
  const id = String(formData.get('id') ?? '');
  const { data } = await supabase.from('articles').select('title, status').eq('id', id).single();
  if (!data || data.status === 'published') return; // unpublish first; never delete live URLs silently
  await supabase.from('articles').delete().eq('id', id);
  await logActivity(supabase, { action: 'delete', entityType: 'article', entityId: id, summary: data.title });
  redirect('/admin/articles?deleted=1');
}

export async function restoreRevision(formData: FormData) {
  const { user, supabase } = await requireStaff('editor');
  const id = String(formData.get('id') ?? '');
  const revisionId = String(formData.get('revision_id') ?? '');
  const { data: rev } = await supabase.from('article_revisions').select('snapshot, version').eq('id', revisionId).eq('article_id', id).single();
  if (!rev) return;
  const s = rev.snapshot as Record<string, unknown>;
  const restorable = ['title', 'subtitle', 'kicker', 'excerpt', 'body_html', 'body_json', 'body_text', 'sources', 'key_facts', 'seo_title', 'seo_description'] as const;
  const patch: Record<string, unknown> = { updated_by: user.id };
  for (const k of restorable) if (k in s) patch[k] = s[k];
  await supabase.from('articles').update(patch).eq('id', id);
  await logActivity(supabase, { action: 'restore_revision', entityType: 'article', entityId: id, summary: `version ${rev.version}` });
  revalidatePath('/', 'layout');
  redirect(`/admin/articles/${id}?saved=revision`);
}

/** Creates the Arabic (or English) counterpart of an article in the same translation group. */
export async function createTranslation(formData: FormData) {
  const { user, supabase } = await requireStaff('writer');
  const id = String(formData.get('id') ?? '');
  const { data: src } = await supabase.from('articles').select('*').eq('id', id).single();
  if (!src) return;
  const locale = src.locale === 'en' ? 'ar' : 'en';
  const { data: existing } = await supabase.from('articles').select('id').eq('translation_group_id', src.translation_group_id).eq('locale', locale).maybeSingle();
  if (existing) redirect(`/admin/articles/${existing.id}`);
  const { data: created, error } = await supabase
    .from('articles')
    .insert({
      locale,
      translation_group_id: src.translation_group_id,
      slug: `${src.slug}-${locale}`,
      title: src.title,
      subtitle: src.subtitle,
      kicker: src.kicker,
      excerpt: src.excerpt,
      body_html: src.body_html,
      body_text: src.body_text,
      body_json: src.body_json,
      cover_media_id: src.cover_media_id,
      cover_caption: src.cover_caption,
      cover_credit: src.cover_credit,
      category_id: src.category_id,
      kind: src.kind,
      disclosure: src.disclosure,
      disclosure_note: src.disclosure_note,
      sources: src.sources,
      key_facts: src.key_facts,
      review_score: src.review_score,
      review_verdict: src.review_verdict,
      review_pros: src.review_pros,
      review_cons: src.review_cons,
      is_sample: src.is_sample,
      status: 'draft',
      created_by: user.id,
      updated_by: user.id,
    })
    .select('id')
    .single();
  if (error || !created) return;
  const { data: authors } = await supabase.from('article_authors').select('author_id, position').eq('article_id', id);
  if (authors?.length) await supabase.from('article_authors').insert(authors.map((a) => ({ ...a, article_id: created.id })));
  await logActivity(supabase, { action: 'create_translation', entityType: 'article', entityId: created.id, summary: `${locale} of ${src.title}` });
  redirect(`/admin/articles/${created.id}?translation=1`);
}
