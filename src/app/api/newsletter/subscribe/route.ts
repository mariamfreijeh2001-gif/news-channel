import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';
import { storeInbox } from '@/lib/server/inbox';
import { ipHash, looksLikeSpam, memoryRateLimit } from '@/lib/server/request';
import { confirmSubscriptionEmail, sendEmail } from '@/lib/email/send';
import { getRepository } from '@/lib/content/repository';

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  locale: z.enum(['en', 'ar']).default('en'),
  source: z.string().max(40).optional(),
  website: z.string().optional(),
  interests: z.array(z.string().max(40)).max(10).optional(),
});

/**
 * Double opt-in: creates a pending subscriber and emails a confirmation link.
 * Re-subscribing an existing address re-sends the confirmation without leaking
 * whether it was already there.
 */
export async function POST(request: NextRequest) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  const { email, locale, source, interests } = parsed.data;
  if (looksLikeSpam(parsed.data)) return NextResponse.json({ ok: true }); // silently drop bots
  const hash = ipHash(request);
  if (!memoryRateLimit(`subscribe:${hash}`, 10)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });

  const settings = await (await getRepository()).getSettings();
  let token: string | null = null;

  if (hasSupabaseEnv()) {
    const supabase = createServiceClient();
    const ok = await supabase.rpc('check_rate_limit', { p_ip_hash: hash, p_form: 'subscribe', p_limit: 10 });
    if (ok.data === false) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .upsert({ email, locale, source, interests: interests ?? [], ip_hash: hash }, { onConflict: 'email', ignoreDuplicates: false })
      .select('status, confirm_token')
      .single();
    if (error) return NextResponse.json({ error: 'storage' }, { status: 500 });
    if (data.status === 'confirmed') return NextResponse.json({ ok: true });
    token = data.confirm_token as string;
  } else {
    token = crypto.randomUUID();
    await storeInbox('newsletter_subscribers', { email, locale, source, status: 'pending', confirm_token: token });
  }

  const mail = confirmSubscriptionEmail({ token, locale, siteName: locale === 'ar' ? settings.nameAr : settings.name, newsletterName: locale === 'ar' ? settings.newsletterNameAr : settings.newsletterName });
  await sendEmail({ to: email, ...mail });
  return NextResponse.json({ ok: true });
}
