import Link from 'next/link';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, statusTone, fmt, ButtonLink } from '@/components/admin/ui';
import { Flash } from '@/components/admin/flash';

export default async function NewslettersAdmin({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { supabase } = await requireStaff('editor');
  const { data } = await supabase.from('newsletter_issues').select('id, slug, locale, subject, status, scheduled_for, sent_at, recipients, updated_at').order('created_at', { ascending: false });
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Newsletters" description="Compose an issue from published articles, send yourself a test, then schedule. Sending goes through Resend with one-click unsubscribe headers." actions={<ButtonLink href="/admin/newsletters/new">New issue</ButtonLink>} />
      <Table head={['Subject', 'Lang', 'Status', 'Scheduled', 'Sent', 'Recipients']}>
        {(data ?? []).map((i) => (
          <tr key={i.id}>
            <td className="px-3 py-2"><Link href={`/admin/newsletters/${i.id}`} className="font-medium hover:text-accent">{i.subject}</Link><div className="font-mono text-xs text-muted">{i.slug}</div></td>
            <td className="px-3 py-2">{i.locale}</td>
            <td className="px-3 py-2"><Badge tone={statusTone(i.status)}>{i.status}</Badge></td>
            <td className="px-3 py-2 text-muted">{fmt(i.scheduled_for)}</td>
            <td className="px-3 py-2 text-muted">{fmt(i.sent_at)}</td>
            <td className="px-3 py-2 text-muted">{i.recipients}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
