import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { storeInbox } from '@/lib/server/inbox';
import { ipHash, looksLikeSpam, memoryRateLimit } from '@/lib/server/request';
import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';
import { sendEmail, layoutEmail } from '@/lib/email/send';
import { getRepository } from '@/lib/content/repository';

const schema = z.object({
  kind: z.enum(['customer_review', 'testimonial', 'letter_of_appreciation', 'partner_recommendation', 'product_feedback', 'letter_to_editor']),
  company: z.string().trim().max(80).optional(),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  organization: z.string().trim().max(160).optional(),
  title: z.string().trim().max(120).optional(),
  headline: z.string().trim().max(160).optional(),
  body: z.string().trim().min(20).max(4000),
  rating: z.coerce.number().int().min(1).max(5).optional().or(z.literal('').transform(() => undefined)),
  consent: z.union([z.literal('on'), z.literal('true'), z.boolean()]).optional(),
  locale: z.enum(['en', 'ar']).optional(),
  website: z.string().optional(),
  startedAt: z.number().optional(),
});

/**
 * Public review / letter submission. Everything lands as `pending` and is
 * invisible until an editor verifies the author and publishes it. Consent is
 * required at submission and recorded with the row.
 */
export async function POST(request: NextRequest) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  if (looksLikeSpam(parsed.data)) return NextResponse.json({ ok: true });
  if (!parsed.data.consent) return NextResponse.json({ error: 'consent_required' }, { status: 400 });
  const hash = ipHash(request);
  if (!memoryRateLimit(`reviews:${hash}`, 3)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  const d = parsed.data;

  let companyId: string | null = null;
  if (d.company && hasSupabaseEnv()) {
    const { data } = await createServiceClient().from('companies').select('id').eq('slug', d.company).maybeSingle();
    companyId = (data?.id as string | undefined) ?? null;
  }
  const stored = await storeInbox('reviews', {
    kind: d.kind,
    locale: d.locale ?? 'en',
    company_id: companyId,
    ...(hasSupabaseEnv() ? {} : { company_slug: d.company ?? null }),
    headline: d.headline || null,
    body: d.body,
    rating: d.rating ?? null,
    author_name: d.name,
    author_title: d.title || null,
    author_organization: d.organization || null,
    author_email: d.email,
    consent_to_publish: true,
    status: 'pending',
    source: 'web_form',
    ip_hash: hash,
  });
  if (!stored.ok) return NextResponse.json({ error: 'storage' }, { status: 500 });

  const settings = await (await getRepository()).getSettings();
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  await sendEmail({
    to: settings.editorialEmail,
    replyTo: d.email,
    subject: `[review:${d.kind}] ${d.name}${d.company ? ` · ${d.company}` : ''}`,
    html: layoutEmail({ title: 'New review submission', siteName: settings.name, bodyHtml: `<p><strong>${esc(d.name)}</strong> &lt;${esc(d.email)}&gt;</p><p style="white-space:pre-wrap">${esc(d.body)}</p><p style="font-size:13px;color:#6b6760">Pending verification in the admin.</p>` }),
  });
  return NextResponse.json({ ok: true });
}
