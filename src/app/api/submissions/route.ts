import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { storeInbox } from '@/lib/server/inbox';
import { ipHash, looksLikeSpam, memoryRateLimit } from '@/lib/server/request';
import { sendEmail, layoutEmail } from '@/lib/email/send';
import { getRepository } from '@/lib/content/repository';

const schema = z.object({
  kind: z.enum(['story_pitch', 'press_release', 'letter', 'correction_request', 'partnership', 'contact']),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  organization: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10).max(8000),
  articleId: z.string().uuid().optional(),
  locale: z.enum(['en', 'ar']).optional(),
  website: z.string().optional(),
  startedAt: z.number().optional(),
});

export async function POST(request: NextRequest) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid', issues: parsed.error.issues.map((i) => i.path.join('.')) }, { status: 400 });
  if (looksLikeSpam(parsed.data)) return NextResponse.json({ ok: true });
  const hash = ipHash(request);
  if (!memoryRateLimit(`submissions:${hash}`, 5)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  const d = parsed.data;
  const stored = await storeInbox('submissions', {
    kind: d.kind,
    name: d.name,
    email: d.email,
    organization: d.organization || null,
    phone: d.phone || null,
    subject: d.subject || null,
    message: d.message,
    article_id: d.articleId ?? null,
    ip_hash: hash,
    user_agent: request.headers.get('user-agent')?.slice(0, 300) ?? null,
  });
  if (!stored.ok) return NextResponse.json({ error: 'storage' }, { status: 500 });

  // Notify the desk. Reply-To is the sender so an editor can answer directly.
  const settings = await (await getRepository()).getSettings();
  const to = d.kind === 'partnership' ? settings.partnershipsEmail : settings.editorialEmail;
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  await sendEmail({
    to,
    replyTo: d.email,
    subject: `[${d.kind}] ${d.subject ?? d.name}`,
    html: layoutEmail({
      title: 'New submission',
      siteName: settings.name,
      bodyHtml: `<p><strong>${esc(d.name)}</strong>${d.organization ? `, ${esc(d.organization)}` : ''} &lt;${esc(d.email)}&gt;</p><p style="white-space:pre-wrap">${esc(d.message)}</p><p style="font-size:13px;color:#6b6760">Kind: ${d.kind}${stored.id ? ` · id ${stored.id}` : ''}</p>`,
    }),
  });
  return NextResponse.json({ ok: true });
}
