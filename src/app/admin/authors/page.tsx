import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

export default async function AuthorsPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff('editor');
  const [{ data }, { data: profiles }] = await Promise.all([supabase.from('authors').select('*').order('sort_order'), supabase.from('profiles').select('id, display_name, email').order('display_name')]);
  const editing = sp.edit ? data?.find((c) => c.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Authors" description="Bylines are real people with a biography. Link each to a login so writers see their own drafts." />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Table head={['Name', 'Title', 'Login', 'Public', '']}>
            {(data ?? []).map((a) => (
              <tr key={a.id}>
                <td className="px-3 py-2">{a.name}<div className="text-meta text-muted">/{a.slug}</div></td>
                <td className="px-3 py-2">{a.title}</td>
                <td className="px-3 py-2 text-muted">{profiles?.find((p) => p.id === a.profile_id)?.email ?? '—'}</td>
                <td className="px-3 py-2">{a.is_public ? '✓' : ''}</td>
                <td className="px-3 py-2 text-end"><a href={`?edit=${a.id}`} className="me-3 underline">Edit</a><DeleteButton table="authors" id={a.id} /></td>
              </tr>
            ))}
          </Table>
        </div>
        <div className="lg:col-span-6">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">{editing ? `Edit ${editing.name}` : 'New author'}</h2>
          <RecordForm
            key={editing?.id ?? 'new'}
            table="authors"
            record={editing}
            fields={[
              { name: 'name', label: 'Name', required: true },
              { name: 'name_ar', label: 'Name (Arabic)', dir: 'rtl' },
              { name: 'slug', label: 'Slug' },
              { name: 'profile_id', label: 'Linked login', type: 'select', options: [{ value: '', label: '— none —' }, ...(profiles ?? []).map((p) => ({ value: p.id, label: `${p.display_name} (${p.email})` }))] },
              { name: 'title', label: 'Role / title' },
              { name: 'title_ar', label: 'Role (Arabic)', dir: 'rtl' },
              { name: 'bio', label: 'Biography', type: 'textarea', span: 2 },
              { name: 'bio_ar', label: 'Biography (Arabic)', type: 'textarea', dir: 'rtl', span: 2 },
              { name: 'email_public', label: 'Public email', type: 'email' },
              { name: 'sort_order', label: 'Order', type: 'number' },
              { name: 'links', label: 'Links (JSON)', type: 'textarea', hint: '[{"platform":"linkedin","url":"https://…"}]', span: 2 },
              { name: 'is_staff', label: 'Staff member', type: 'checkbox' },
              { name: 'is_public', label: 'Show on the team page', type: 'checkbox' },
            ]}
          />
        </div>
      </div>
    </>
  );
}
