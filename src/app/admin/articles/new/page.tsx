import { requireStaff, atLeast } from '@/lib/admin/session';
import { ArticleEditor } from '@/components/admin/article-editor';
import { loadEditorOptions } from '@/lib/admin/editor-options';

export default async function NewArticlePage({ searchParams }: { searchParams: Promise<{ locale?: string; kind?: string }> }) {
  const { locale, kind } = await searchParams;
  const { user, supabase } = await requireStaff();
  const options = await loadEditorOptions(supabase);
  const me = options.authors.find((a) => a.profile_id === user.id);
  return (
    <ArticleEditor
      article={null}
      defaults={{ locale: locale === 'ar' ? 'ar' : 'en', kind: kind ?? 'news', authorIds: me ? [me.id] : [] }}
      options={options}
      role={user.role}
      canPublish={atLeast(user.role, 'editor')}
      history={{ events: [], revisions: [], corrections: [], siblings: [] }}
    />
  );
}
