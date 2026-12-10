import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

export default async function RedirectsPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff('editor');
  const { data } = await supabase.from('redirects').select('*').order('created_at', { ascending: false });
  const editing = sp.edit ? data?.find((c) => c.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Redirects" description="Keep old URLs alive. Use 301 for permanent moves (renamed slugs, pages from the previous site)." />
      <div className="mb-6 border border-rule p-3">
        <RecordForm
          key={editing?.id ?? 'new'}
          table="redirects"
          record={editing}
          compact
          fields={[
            { name: 'from_path', label: 'From path', required: true, hint: 'e.g. /2024/old-story' },
            { name: 'to_path', label: 'To path or URL', required: true },
            { name: 'status_code', label: 'Code', type: 'select', options: ['301', '302', '307', '308'].map((c) => ({ value: c, label: c })) },
            { name: 'note', label: 'Note' },
            { name: 'is_active', label: 'Active', type: 'checkbox' },
          ]}
          submitLabel={editing ? 'Update' : 'Add redirect'}
        />
      </div>
      <Table head={['From', 'To', 'Code', 'Hits', 'Active', '']}>
        {(data ?? []).map((r) => (
          <tr key={r.id}>
            <td className="px-3 py-2 font-mono text-xs">{r.from_path}</td>
            <td className="px-3 py-2 font-mono text-xs">{r.to_path}</td>
            <td className="px-3 py-2">{r.status_code}</td>
            <td className="px-3 py-2 text-muted">{r.hits}</td>
            <td className="px-3 py-2">{r.is_active ? '✓' : '—'}</td>
            <td className="px-3 py-2 text-end"><a href={`?edit=${r.id}`} className="me-3 underline">Edit</a><DeleteButton table="redirects" id={r.id} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
