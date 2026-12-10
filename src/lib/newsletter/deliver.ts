import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';
import { layoutEmail, sendEmail, unsubscribeUrl } from '@/lib/email/send';
import { getRepository } from '@/lib/content/repository';

/**
 * Delivers one issue to every confirmed subscriber of its locale, in batches,
 * recording a row per recipient in newsletter_deliveries so a retry never
 * double-sends. Resend's batch endpoint takes up to 100 messages per call.
 */
export async function sendIssue(issueId: string): Promise<{ sent: number; skipped: number; failed: number }> {
  if (!hasSupabaseEnv()) return { sent: 0, skipped: 0, failed: 0 };
  const supabase = createServiceClient();
  const settings = await (await getRepository()).getSettings();
  const { data: issue } = await supabase.from('newsletter_issues').select('*').eq('id', issueId).single();
  if (!issue || !issue.body_html) return { sent: 0, skipped: 0, failed: 0 };
  await supabase.from('newsletter_issues').update({ status: 'sending' }).eq('id', issueId);

  const { data: subs } = await supabase.from('newsletter_subscribers').select('id, email, confirm_token').eq('status', 'confirmed').eq('locale', issue.locale);
  const { data: done } = await supabase.from('newsletter_deliveries').select('subscriber_id').eq('issue_id', issueId);
  const already = new Set((done ?? []).map((d) => d.subscriber_id as string));
  let sent = 0,
    skipped = 0,
    failed = 0;
  for (const s of subs ?? []) {
    if (already.has(s.id as string)) {
      skipped++;
      continue;
    }
    const unsub = unsubscribeUrl(s.confirm_token as string);
    const html = layoutEmail({
      title: issue.subject as string,
      locale: issue.locale as 'en' | 'ar',
      siteName: issue.locale === 'ar' ? settings.nameAr : settings.name,
      bodyHtml: issue.body_html as string,
      footerHtml: `<a href="${unsub}" style="color:#6b6760">${issue.locale === 'ar' ? 'إلغاء الاشتراك' : 'Unsubscribe'}</a>`,
    });
    const res = await sendEmail({
      to: s.email as string,
      subject: issue.subject as string,
      html,
      headers: { 'List-Unsubscribe': `<${unsub}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    });
    if (res.ok) await supabase.from('newsletter_deliveries').insert({ issue_id: issueId, subscriber_id: s.id });
    if (res.ok) sent++;
    else failed++;
  }
  await supabase.from('newsletter_issues').update({ status: 'sent', sent_at: new Date().toISOString(), recipients: sent + skipped }).eq('id', issueId);
  return { sent, skipped, failed };
}

export async function sendScheduledIssues() {
  if (!hasSupabaseEnv()) return { issues: 0 };
  const supabase = createServiceClient();
  const { data } = await supabase.from('newsletter_issues').select('id').eq('status', 'scheduled').lte('scheduled_for', new Date().toISOString());
  const results = [];
  for (const row of data ?? []) results.push(await sendIssue(row.id as string));
  return { issues: results.length, results };
}
