import { NextResponse } from 'next/server';
import { getStaffUser } from '@/lib/admin/session';
import { createSessionClient } from '@/lib/supabase/server';

export async function GET() {
  const user = await getStaffUser();
  if (!user || user.role !== 'admin') return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const supabase = await createSessionClient();
  const { data } = await supabase.from('newsletter_subscribers').select('email, locale, confirmed_at, source').eq('status', 'confirmed').order('confirmed_at');
  const rows = [['email', 'locale', 'confirmed_at', 'source'], ...(data ?? []).map((r) => [r.email, r.locale, r.confirmed_at ?? '', r.source ?? ''])];
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  return new NextResponse(csv, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="subscribers-${new Date().toISOString().slice(0, 10)}.csv"`, 'cache-control': 'no-store' } });
}
