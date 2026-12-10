import { NextResponse, type NextRequest } from 'next/server';
import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';

async function handle(request: NextRequest, token: string) {
  const redirectTo = (status: string) => NextResponse.redirect(new URL(`/newsletter?status=${status}`, request.url));
  if (!/^[a-f0-9-]{20,80}$/i.test(token)) return redirectTo('invalid');
  if (!hasSupabaseEnv()) return redirectTo('unsubscribed');
  const supabase = createServiceClient();
  const { data } = await supabase
    .from('newsletter_subscribers')
    .update({ status: 'unsubscribed', unsubscribed_at: new Date().toISOString() })
    .eq('confirm_token', token)
    .select('id')
    .maybeSingle();
  return redirectTo(data ? 'unsubscribed' : 'invalid');
}

export async function GET(request: NextRequest) {
  return handle(request, request.nextUrl.searchParams.get('token') ?? '');
}

/** RFC 8058 one-click unsubscribe (List-Unsubscribe-Post). */
export async function POST(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token') ?? '';
  const res = await handle(request, token);
  return res.status === 307 || res.status === 302 ? NextResponse.json({ ok: true }) : res;
}
