'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import sanitizeHtml from 'sanitize-html';
import { requireStaff, logActivity, type Role } from '@/lib/admin/session';
import { slugify } from '@/lib/utils';

/**
 * Generic, whitelisted upsert/delete for the simpler admin entities. Each
 * table declares the fields a form may set and how to coerce them; anything
 * not listed is ignored. RLS still decides what the user may actually write.
 */
type Coerce = 'text' | 'html' | 'int' | 'bool' | 'json' | 'slug' | 'date' | 'array';
interface TableSpec {
  min: Role;
  fields: Record<string, Coerce>;
  back: string;
  revalidate?: string[];
}

const TABLES: Record<string, TableSpec> = {
  categories: { min: 'editor', back: '/admin/categories', fields: { slug: 'slug', name: 'text', name_ar: 'text', description: 'text', description_ar: 'text', sort_order: 'int', show_in_nav: 'bool', show_on_home: 'bool', seo_title: 'text', seo_description: 'text' } },
  tags: { min: 'writer', back: '/admin/tags', fields: { slug: 'slug', name: 'text', name_ar: 'text' } },
  authors: { min: 'editor', back: '/admin/authors', fields: { slug: 'slug', name: 'text', name_ar: 'text', title: 'text', title_ar: 'text', bio: 'text', bio_ar: 'text', email_public: 'text', links: 'json', is_staff: 'bool', is_public: 'bool', sort_order: 'int', profile_id: 'text', avatar_media_id: 'text' } },
  companies: { min: 'writer', back: '/admin/companies', fields: { slug: 'slug', name: 'text', name_ar: 'text', kind: 'text', status: 'text', parent_id: 'text', tagline: 'text', tagline_ar: 'text', overview_html: 'html', overview_html_ar: 'html', industry: 'text', specialization: 'text', headquarters: 'text', founded_year: 'int', website_url: 'text', logo_media_id: 'text', cover_media_id: 'text', is_affiliated: 'bool', is_featured: 'bool', is_public: 'bool', sort_order: 'int', seo_title: 'text', seo_description: 'text' } },
  company_links: { min: 'writer', back: '/admin/companies', fields: { company_id: 'text', platform: 'text', url: 'text', label: 'text', is_verified: 'bool', sort_order: 'int' } },
  company_updates: { min: 'writer', back: '/admin/companies', fields: { company_id: 'text', title: 'text', title_ar: 'text', body_html: 'html', kind: 'text', link_url: 'text', occurred_on: 'date', is_public: 'bool' } },
  company_achievements: { min: 'editor', back: '/admin/companies', fields: { company_id: 'text', title: 'text', title_ar: 'text', description: 'text', achieved_on: 'date', evidence_url: 'text', is_verified: 'bool', sort_order: 'int' } },
  company_gallery: { min: 'writer', back: '/admin/companies', fields: { company_id: 'text', media_id: 'text', caption: 'text', sort_order: 'int' } },
  redirects: { min: 'editor', back: '/admin/redirects', fields: { from_path: 'text', to_path: 'text', status_code: 'int', is_active: 'bool', note: 'text' } },
  social_accounts: { min: 'editor', back: '/admin/social', fields: { platform: 'text', handle: 'text', url: 'text', label: 'text', show_in_header: 'bool', show_in_footer: 'bool', sort_order: 'int' } },
  social_posts: { min: 'editor', back: '/admin/social', fields: { platform: 'text', url: 'text', title: 'text', embed_html: 'html', thumbnail_media_id: 'text', company_id: 'text', posted_at: 'date', is_featured: 'bool', is_public: 'bool', sort_order: 'int' } },
  pages: { min: 'editor', back: '/admin/pages', fields: { slug: 'slug', locale: 'text', title: 'text', subtitle: 'text', body_html: 'html', status: 'text', seo_title: 'text', seo_description: 'text', show_in_footer: 'bool', sort_order: 'int' }, revalidate: ['/'] },
  media: { min: 'contributor', back: '/admin/media', fields: { alt: 'text', alt_ar: 'text', caption: 'text', caption_ar: 'text', credit: 'text', credit_url: 'text', license: 'text', source_url: 'text', tags: 'array' } },
  newsletter_issues: { min: 'editor', back: '/admin/newsletters', fields: { slug: 'slug', locale: 'text', subject: 'text', preheader: 'text', intro_html: 'html', body_html: 'html', scheduled_for: 'date', status: 'text', web_version: 'bool' } },
  placements: { min: 'editor', back: '/admin/homepage', fields: { slot: 'text', locale: 'text', article_id: 'text', company_id: 'text', social_post_id: 'text', position: 'int', starts_at: 'date', ends_at: 'date' }, revalidate: ['/'] },
  reviews: { min: 'editor', back: '/admin/reviews', fields: { kind: 'text', locale: 'text', company_id: 'text', article_id: 'text', headline: 'text', body: 'text', rating: 'int', author_name: 'text', author_title: 'text', author_organization: 'text', author_email: 'text', external_url: 'text', external_outlet: 'text', consent_to_publish: 'bool', is_verified: 'bool', verification_note: 'text', status: 'text', is_featured: 'bool', sort_order: 'int', source: 'text' }, revalidate: ['/'] },
  submissions: { min: 'editor', back: '/admin/submissions', fields: { status: 'text', internal_note: 'text', assigned_to: 'text' } },
  profiles: { min: 'admin', back: '/admin/users', fields: { role: 'text', is_active: 'bool', display_name: 'text' } },
};

const htmlOptions: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'h2', 'h3', 'iframe']),
  allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, img: ['src', 'alt', 'width', 'height'], iframe: ['src', 'width', 'height', 'allow', 'allowfullscreen', 'title'], '*': ['dir', 'lang', 'class'] },
  allowedIframeHostnames: ['www.youtube-nocookie.com', 'www.youtube.com', 'player.vimeo.com', 'www.linkedin.com', 'www.instagram.com', 'www.facebook.com', 'platform.twitter.com'],
};

function coerce(kind: Coerce, raw: FormDataEntryValue | null, all: FormData, key: string): unknown {
  const v = raw === null ? '' : String(raw);
  switch (kind) {
    case 'bool':
      return all.get(key) === 'on' || v === 'true';
    case 'int':
      return v.trim() === '' ? null : Number.parseInt(v, 10);
    case 'slug':
      return v.trim() ? slugify(v) : null;
    case 'html':
      return v.trim() ? sanitizeHtml(v, htmlOptions) : null;
    case 'json':
      try {
        return v.trim() ? JSON.parse(v) : [];
      } catch {
        return [];
      }
    case 'array':
      return v.split(',').map((s) => s.trim()).filter(Boolean);
    case 'date':
      return v.trim() ? (v.length <= 10 ? v : new Date(v).toISOString()) : null;
    default:
      return v.trim() === '' ? null : v.trim();
  }
}

export async function saveRecord(formData: FormData) {
  const table = String(formData.get('_table') ?? '');
  const spec = TABLES[table];
  if (!spec) throw new Error(`Unknown table ${table}`);
  const { user, supabase } = await requireStaff(spec.min);
  const id = String(formData.get('id') ?? '');
  const row: Record<string, unknown> = {};
  for (const [field, kind] of Object.entries(spec.fields)) {
    if (kind === 'bool' || formData.has(field)) row[field] = coerce(kind, formData.get(field), formData, field);
  }
  // Every bool checkbox absent from the form means false, which is what we want for toggles.
  let error: { message: string } | null = null;
  let newId = id;
  if (id) {
    ({ error } = await supabase.from(table).update(row).eq('id', id));
  } else {
    const res = await supabase.from(table).insert(row).select('id').single();
    error = res.error;
    newId = (res.data?.id as string) ?? '';
  }
  if (error) redirect(`${String(formData.get('_back') ?? spec.back)}?error=${encodeURIComponent(error.message)}`);
  await logActivity(supabase, { action: id ? 'update' : 'create', entityType: table, entityId: newId, summary: String(row.name ?? row.title ?? row.subject ?? row.from_path ?? row.author_name ?? row.display_name ?? user.email).slice(0, 120) });
  for (const p of spec.revalidate ?? []) revalidatePath(p, 'layout');
  revalidatePath('/', 'layout');
  redirect(`${String(formData.get('_back') ?? spec.back)}?saved=1`);
}

export async function deleteRecord(formData: FormData) {
  const table = String(formData.get('_table') ?? '');
  const spec = TABLES[table];
  if (!spec) throw new Error(`Unknown table ${table}`);
  const { supabase } = await requireStaff(spec.min === 'contributor' ? 'editor' : spec.min);
  const id = String(formData.get('id') ?? '');
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) redirect(`${String(formData.get('_back') ?? spec.back)}?error=${encodeURIComponent(error.message)}`);
  await logActivity(supabase, { action: 'delete', entityType: table, entityId: id });
  revalidatePath('/', 'layout');
  redirect(`${String(formData.get('_back') ?? spec.back)}?deleted=1`);
}
