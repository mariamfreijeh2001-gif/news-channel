import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, statusTone, fmt } from '@/components/admin/ui';
import { exportSubscribers } from '@/lib/admin/subscriber-actions';

export default async function SubscribersPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const { status = 'confirmed', q = '' } = await searchParams;
  const { supabase } = await requireStaff('editor');
  const counts = await Promise.all(['pending', 'confirmed', 'unsubscribed', 'bounced'].map(async (s) => [s, (await supabase.from('newsletter_subscribers').select('id', { count: 'exact', head: true }).eq('status', s)).count ?? 0] as const));
  let query = supabase.from('newsletter_subscribers').select('id, email, locale, status, source, created_at, confirmed_at').order('created_at', { ascending: false }).limit(200);
  if (status !== 'all') query = query.eq('status', status);
  if (q) query = query.ilike('email', `%${q}%`);
  const { data } = await query;
  return (
    <>
      <PageHeader title="Subscribers" description="Double opt-in. Addresses are personal data: export only for sending, never share." actions={<form action={exportSubscribers}><button className="border border-ink px-3 py-1.5 text-sm font-semibold">Export confirmed (CSV)</button></form>} />
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        {counts.map(([s, n]) => (
          <a key={s} href={`?status=${s}`} className={`border px-2 py-1 ${status === s ? 'border-ink bg-ink text-paper' : 'border-rule'}`}>{s} ({n})</a>
        ))}
        <form className="ms-auto flex gap-2">
          <input type="hidden" name="status" value={status} />
          <input name="q" defaultValue={q} placeholder="Search email" className="border border-rule bg-paper px-2 py-1" />
          <button className="border border-ink px-2 py-1">Search</button>
        </form>
      </div>
      <Table head={['Email', 'Lang', 'Status', 'Source', 'Signed up', 'Confirmed']}>
        {(data ?? []).map((s) => (
          <tr key={s.id}>
            <td className="px-3 py-2">{s.email}</td>
            <td className="px-3 py-2">{s.locale}</td>
            <td className="px-3 py-2"><Badge tone={statusTone(s.status)}>{s.status}</Badge></td>
            <td className="px-3 py-2 text-muted">{s.source}</td>
            <td className="px-3 py-2 text-muted">{fmt(s.created_at)}</td>
            <td className="px-3 py-2 text-muted">{fmt(s.confirmed_at)}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
