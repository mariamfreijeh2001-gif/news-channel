import type { SupabaseClient } from '@supabase/supabase-js';

export interface EditorOptions {
  categories: { id: string; name: string; slug: string }[];
  authors: { id: string; name: string; profile_id: string | null }[];
  tags: { id: string; name: string; slug: string }[];
  companies: { id: string; name: string; is_affiliated: boolean }[];
}

export async function loadEditorOptions(supabase: SupabaseClient): Promise<EditorOptions> {
  const [c, a, t, co] = await Promise.all([
    supabase.from('categories').select('id, name, slug').order('sort_order'),
    supabase.from('authors').select('id, name, profile_id').order('sort_order'),
    supabase.from('tags').select('id, name, slug').order('name'),
    supabase.from('companies').select('id, name, is_affiliated').order('sort_order'),
  ]);
  return { categories: c.data ?? [], authors: a.data ?? [], tags: t.data ?? [], companies: co.data ?? [] };
}
