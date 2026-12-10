import { NextResponse, type NextRequest } from 'next/server';
import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token') ?? '';
  const redirectTo = (status: string) => NextResponse.redirect(new URL(`/newsletter?status=${status}`, request.url));
  if (!/^[a-f0-9-]{20,80}$/i.test(token)) return redirectTo('invalid');
  if (!hasSupabaseEnv()) return redirectTo('confirmed'); // local demo
  const supabase = createServiceClient();
  const { data } = await supabase
    .from('newsletter_subscribers')
    .update({ status: 'confirmed', confirmed_at: new Date().toISOString() })
    .eq('confirm_token', token)
    .in('status', ['pending', 'unsubscribed'])
    .select('id')
    .maybeSingle();
  return redirectTo(data ? 'confirmed' : 'invalid');
}
