import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, fmt } from '@/components/admin/ui';

export default async function ActivityPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: p } = await searchParams;
  const { supabase } = await requireStaff('editor');
  const page = Math.max(1, Number(p ?? 1) || 1);
  const size = 100;
  const { data } = await supabase.from('activity_logs').select('*, profiles:actor_id(display_name)').order('created_at', { ascending: false }).range((page - 1) * size, page * size - 1);
  return (
    <>
      <PageHeader title="Activity log" description="Who changed what. Kept for accountability and for reconstructing editorial decisions." />
      <Table head={['When', 'Who', 'Action', 'Entity', 'Summary']}>
        {(data ?? []).map((e) => (
          <tr key={e.id}>
            <td className="px-3 py-2 text-muted">{fmt(e.created_at)}</td>
            <td className="px-3 py-2">{(e.profiles as { display_name: string } | null)?.display_name ?? 'system'}</td>
            <td className="px-3 py-2">{e.action}</td>
            <td className="px-3 py-2 text-muted">{e.entity_type} {e.entity_id ? <span className="font-mono text-xs">{String(e.entity_id).slice(0, 8)}</span> : null}</td>
            <td className="px-3 py-2">{e.summary}</td>
          </tr>
        ))}
      </Table>
      <div className="mt-4 flex justify-between text-sm">
        {page > 1 ? <a href={`?page=${page - 1}`}>← Newer</a> : <span />}
        {(data?.length ?? 0) === size ? <a href={`?page=${page + 1}`}>Older →</a> : <span />}
      </div>
    </>
  );
}
