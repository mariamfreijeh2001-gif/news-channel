import { Resend } from 'resend';
import { SITE_URL } from '@/lib/utils';

const from = () => process.env.EMAIL_FROM ?? 'Washington Today <no-reply@washingtontoday.net>';

function client(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

/** Sends through Resend when configured; otherwise logs so local runs still show what would go out. */
export async function sendEmail(opts: { to: string; subject: string; html: string; text?: string; replyTo?: string; headers?: Record<string, string> }) {
  const resend = client();
  if (!resend) {
    console.info(`[email:dry-run] to=${opts.to} subject=${JSON.stringify(opts.subject)}`);
    return { ok: true, dryRun: true };
  }
  const { error } = await resend.emails.send({ from: from(), to: opts.to, subject: opts.subject, html: opts.html, text: opts.text, replyTo: opts.replyTo ?? process.env.EMAIL_REPLY_TO, headers: opts.headers });
  if (error) {
    console.error('[email] send failed', error);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Minimal, table-free HTML that renders the same in every client. */
export function layoutEmail(opts: { title: string; bodyHtml: string; footerHtml?: string; locale?: 'en' | 'ar'; siteName: string }) {
  const rtl = opts.locale === 'ar';
  return `<!doctype html><html lang="${opts.locale ?? 'en'}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escape(opts.title)}</title></head>
<body style="margin:0;background:#f7f5f0;color:#121212;font-family:Georgia,'Times New Roman',serif;">
<div style="max-width:600px;margin:0 auto;padding:32px 20px;">
<p style="font-family:Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8a1538;margin:0 0 8px">${escape(opts.siteName)}</p>
<div style="border-top:2px solid #121212;padding-top:16px;font-size:17px;line-height:1.55">${opts.bodyHtml}</div>
<div style="border-top:1px solid #d9d5ce;margin-top:32px;padding-top:12px;font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#6b6760">${opts.footerHtml ?? `<a href="${SITE_URL}" style="color:#6b6760">${escape(SITE_URL.replace(/^https?:\/\//, ''))}</a>`}</div>
</div></body></html>`;
}

export function confirmSubscriptionEmail(opts: { token: string; locale: 'en' | 'ar'; siteName: string; newsletterName: string }) {
  const url = `${SITE_URL}/api/newsletter/confirm?token=${encodeURIComponent(opts.token)}`;
  const ar = opts.locale === 'ar';
  const body = ar
    ? `<p>شكراً لاشتراكك في <strong>${escape(opts.newsletterName)}</strong>. يرجى تأكيد بريدك الإلكتروني بالنقر على الرابط التالي:</p><p><a href="${url}" style="display:inline-block;background:#121212;color:#f7f5f0;padding:10px 18px;text-decoration:none;font-family:Helvetica,Arial,sans-serif;font-size:14px">تأكيد الاشتراك</a></p><p style="font-size:14px;color:#6b6760">إذا لم تطلب هذا الاشتراك فتجاهل هذه الرسالة ولن نرسل لك شيئاً آخر.</p>`
    : `<p>Thanks for signing up to <strong>${escape(opts.newsletterName)}</strong>. Please confirm your address by clicking the link below:</p><p><a href="${url}" style="display:inline-block;background:#121212;color:#f7f5f0;padding:10px 18px;text-decoration:none;font-family:Helvetica,Arial,sans-serif;font-size:14px">Confirm subscription</a></p><p style="font-size:14px;color:#6b6760">If you did not request this, ignore this message and we will not email you again.</p>`;
  return {
    subject: ar ? `تأكيد الاشتراك في ${opts.newsletterName}` : `Confirm your subscription to ${opts.newsletterName}`,
    html: layoutEmail({ title: 'Confirm subscription', bodyHtml: body, locale: opts.locale, siteName: opts.siteName }),
    text: ar ? `أكّد اشتراكك: ${url}` : `Confirm your subscription: ${url}`,
  };
}

export function unsubscribeUrl(token: string) {
  return `${SITE_URL}/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`;
}
