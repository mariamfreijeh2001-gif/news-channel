import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, fmt } from '@/components/admin/ui';
import { RecordForm } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const sp = await searchParams;
  const { user, supabase } = await requireStaff('admin');
  const { data } = await supabase.from('profiles').select('*').order('created_at');
  const editing = sp.edit ? data?.find((c) => c.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Users and roles" description="Accounts are created in Supabase Auth (invite by email). The first account became admin automatically; set everyone else’s role here." />
      <div className="mb-4 border border-rule p-3 text-sm text-ink-soft">
        <strong>Roles.</strong> Contributor: writes and submits own drafts. Writer: also edits others’ drafts in review, manages tags and companies. Editor: approves, publishes, schedules, moderates reviews and submissions, edits pages and newsletters. Admin: everything, including settings, users and deletions.
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Table head={['Name', 'Email', 'Role', 'Active', 'Last seen', '']}>
            {(data ?? []).map((p) => (
              <tr key={p.id}>
                <td className="px-3 py-2">{p.display_name}{p.id === user.id ? <span className="text-muted"> (you)</span> : null}</td>
                <td className="px-3 py-2 text-muted">{p.email}</td>
                <td className="px-3 py-2"><Badge tone={p.role === 'admin' ? 'accent' : 'neutral'}>{p.role}</Badge></td>
                <td className="px-3 py-2">{p.is_active ? '✓' : '—'}</td>
                <td className="px-3 py-2 text-muted">{fmt(p.last_seen_at)}</td>
                <td className="px-3 py-2 text-end"><a href={`?edit=${p.id}`} className="underline">Edit</a></td>
              </tr>
            ))}
          </Table>
        </div>
        <div className="lg:col-span-5">
          {editing ? (
            <>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Edit {editing.email}</h2>
              <RecordForm
                key={editing.id}
                table="profiles"
                record={editing}
                fields={[
                  { name: 'display_name', label: 'Display name', required: true },
                  { name: 'role', label: 'Role', type: 'select', options: ['contributor', 'writer', 'editor', 'admin'].map((r) => ({ value: r, label: r })) },
                  { name: 'is_active', label: 'Active (inactive users cannot sign in to the newsroom)', type: 'checkbox' },
                ]}
              />
            </>
          ) : (
            <p className="text-sm text-muted">Select a user to change their role.</p>
          )}
        </div>
      </div>
    </>
  );
}
