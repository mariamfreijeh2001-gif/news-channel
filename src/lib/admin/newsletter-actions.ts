'use server';
import { redirect } from 'next/navigation';
import { requireStaff, logActivity } from '@/lib/admin/session';
import { renderIssueBody } from '@/lib/newsletter/render';
import { layoutEmail, sendEmail } from '@/lib/email/send';
import { sendIssue } from '@/lib/newsletter/deliver';
import { getRepository } from '@/lib/content/repository';
import type { ArticleSummary, Locale } from '@/lib/content/types';

/** Fills body_html from the chosen article ids + intro. The editor can still hand-edit the HTML afterwards. */
export async function composeIssue(formData: FormData) {
  const { supabase } = await requireStaff('editor');
  const id = String(formData.get('id') ?? '');
  const ids = String(formData.get('article_ids') ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const { data: issue } = await supabase.from('newsletter_issues').select('id, locale, intro_html').eq('id', id).single();
  if (!issue) return;
  const { data: rows } = await supabase.from('articles').select('id, slug, title, excerpt, kicker, disclosure, locale, categories(slug, name)').in('id', ids);
  const ordered = ids.map((i) => rows?.find((r) => r.id === i)).filter(Boolean) as NonNullable<typeof rows>[number][];
  const articles: ArticleSummary[] = ordered.map((r) => {
    const cat = r.categories as unknown as { slug: string; name: string } | null;
    return { id: r.id, slug: r.slug, title: r.title, excerpt: r.excerpt, kicker: r.kicker, disclosure: r.disclosure, locale: r.locale as Locale, category: cat ? { slug: cat.slug, name: cat.name, sortOrder: 0, showInNav: true, showOnHome: true } : null, authors: [], publishedAt: '', readingMinutes: 1, kind: 'news' } as unknown as ArticleSummary;
  });
  const body = renderIssueBody({ introHtml: issue.intro_html, articles, locale: issue.locale as Locale });
  await supabase.from('newsletter_issues').update({ body_html: body, article_ids: ids }).eq('id', id);
  redirect(`/admin/newsletters/${id}?saved=1`);
}

export async function sendTest(formData: FormData) {
  const { user, supabase } = await requireStaff('editor');
  const id = String(formData.get('id') ?? '');
  const { data: issue } = await supabase.from('newsletter_issues').select('*').eq('id', id).single();
  if (!issue?.body_html) redirect(`/admin/newsletters/${id}?error=Compose+the+issue+first`);
  const settings = await (await getRepository()).getSettings();
  await sendEmail({ to: user.email, subject: `[TEST] ${issue.subject}`, html: layoutEmail({ title: issue.subject, bodyHtml: issue.body_html, locale: issue.locale, siteName: settings.name }) });
  await logActivity(supabase, { action: 'test_send', entityType: 'newsletter_issues', entityId: id, summary: user.email });
  redirect(`/admin/newsletters/${id}?saved=1&test=1`);
}

export async function sendNow(formData: FormData) {
  const { supabase } = await requireStaff('admin');
  const id = String(formData.get('id') ?? '');
  const result = await sendIssue(id);
  await logActivity(supabase, { action: 'send', entityType: 'newsletter_issues', entityId: id, summary: `sent ${result.sent}, skipped ${result.skipped}, failed ${result.failed}` });
  redirect(`/admin/newsletters/${id}?saved=1&sent=${result.sent}`);
}
