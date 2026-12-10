import { NextResponse, type NextRequest } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';
import { verifyCronAuth } from '@/lib/server/request';

/**
 * Publishes scheduled articles whose time has come. Called by GitHub Actions
 * (.github/workflows/cron.yml) every 5 minutes, or by pg_cron when available. Idempotent.
 */
export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!hasSupabaseEnv()) return NextResponse.json({ published: 0, note: 'no database configured' });
  const supabase = createServiceClient();
  const { data, error } = await supabase.rpc('publish_due_articles');
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const count = typeof data === 'number' ? data : Array.isArray(data) ? data.length : 0;
  if (count > 0) {
    revalidatePath('/', 'layout');
  }
  return NextResponse.json({ published: count });
}
