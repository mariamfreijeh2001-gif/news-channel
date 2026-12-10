import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';
import { deviceOf, referrerHost, visitorHash } from '@/lib/server/request';

const schema = z.object({
  articleId: z.string().uuid().optional(),
  path: z.string().max(300),
  locale: z.enum(['en', 'ar']).optional(),
  referrer: z.string().max(500).nullable().optional(),
});

/** First-party readership counter. No cookies, no raw IPs; bots are ignored. */
export async function POST(request: NextRequest) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const device = deviceOf(request);
  if (device === 'bot' || !hasSupabaseEnv()) return NextResponse.json({ ok: true });
  const supabase = createServiceClient();
  await supabase.rpc('record_page_view', {
    p_article_id: parsed.data.articleId ?? null,
    p_path: parsed.data.path,
    p_locale: parsed.data.locale ?? null,
    p_visitor_hash: visitorHash(request),
    p_referrer_host: referrerHost(parsed.data.referrer),
    p_country: request.headers.get('x-vercel-ip-country'),
    p_device: device,
  });
  return NextResponse.json({ ok: true });
}
