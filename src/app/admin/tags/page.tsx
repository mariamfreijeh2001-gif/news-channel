import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

export default async function TagsPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff('writer');
  const { data } = await supabase.from('tags').select('*, article_tags(count)').order('name');
  const editing = sp.edit ? data?.find((c) => c.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Tags" description="Topics that cut across sections. Keep them few and specific." />
      <div className="mb-6 border border-rule p-3">
        <RecordForm key={editing?.id ?? 'new'} table="tags" record={editing} compact fields={[{ name: 'name', label: 'Name', required: true }, { name: 'name_ar', label: 'Arabic', dir: 'rtl' }, { name: 'slug', label: 'Slug' }]} submitLabel={editing ? 'Update' : 'Add tag'} />
      </div>
      <Table head={['Tag', 'Slug', 'Articles', '']}>
        {(data ?? []).map((t) => (
          <tr key={t.id}>
            <td className="px-3 py-2">{t.name} <span className="text-muted">{t.name_ar}</span></td>
            <td className="px-3 py-2 font-mono text-xs">{t.slug}</td>
            <td className="px-3 py-2 text-muted">{(t.article_tags as { count: number }[])?.[0]?.count ?? 0}</td>
            <td className="px-3 py-2 text-end"><a href={`?edit=${t.id}`} className="me-3 underline">Edit</a><DeleteButton table="tags" id={t.id} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
