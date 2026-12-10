import { notFound } from 'next/navigation';
import { requireStaff, atLeast } from '@/lib/admin/session';
import { ArticleEditor } from '@/components/admin/article-editor';
import { loadEditorOptions } from '@/lib/admin/editor-options';
import { Notice } from '@/components/admin/ui';

export default async function EditArticlePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; translation?: string }> }) {
  const { id } = await params;
  const { saved, translation } = await searchParams;
  const { user, supabase } = await requireStaff();
  const [{ data: article }, options] = await Promise.all([
    supabase.from('articles').select('*, article_authors(author_id, position), article_tags(tag_id), article_companies(company_id), media:cover_media_id(id, url, alt)').eq('id', id).maybeSingle(),
    loadEditorOptions(supabase),
  ]);
  if (!article) notFound();
  const [{ data: events }, { data: revisions }, { data: corrections }, { data: siblings }] = await Promise.all([
    supabase.from('editorial_events').select('id, event, note, from_status, to_status, created_at, profiles:actor_id(display_name)').eq('article_id', id).order('created_at', { ascending: false }).limit(30),
    supabase.from('article_revisions').select('id, version, change_summary, created_at, profiles:created_by(display_name)').eq('article_id', id).order('version', { ascending: false }).limit(20),
    supabase.from('corrections').select('id, note, note_ar, corrected_at').eq('article_id', id).order('corrected_at', { ascending: false }),
    supabase.from('articles').select('id, locale, title, status').eq('translation_group_id', article.translation_group_id).neq('id', id),
  ]);
  return (
    <>
      {saved === 'correction' ? <Notice kind="success">Correction added and shown on the article.</Notice> : null}
      {saved === 'revision' ? <Notice kind="success">Revision restored. Review and save.</Notice> : null}
      {translation ? <Notice kind="info">Translation draft created. Translate the body (the AI panel can produce a first pass) and save.</Notice> : null}
      <ArticleEditor
        article={article}
        options={options}
        role={user.role}
        canPublish={atLeast(user.role, 'editor')}
        history={{ events: events ?? [], revisions: revisions ?? [], corrections: corrections ?? [], siblings: siblings ?? [] }}
      />
    </>
  );
}
