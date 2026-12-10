import { NextResponse, type NextRequest } from 'next/server';
import { getStaffUser } from '@/lib/admin/session';
import { createSessionClient } from '@/lib/supabase/server';

/** Finds existing articles with similar titles (trigram similarity) so a desk does not cover the same story twice. */
export async function GET(request: NextRequest) {
  const user = await getStaffUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const title = request.nextUrl.searchParams.get('title')?.trim() ?? '';
  const exclude = request.nextUrl.searchParams.get('exclude');
  if (title.length < 8) return NextResponse.json({ items: [] });
  const supabase = await createSessionClient();
  const { data } = await supabase.rpc('similar_articles', { p_title: title, p_exclude: exclude || null, p_limit: 5 });
  return NextResponse.json({ items: data ?? [] });
}
