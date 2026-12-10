import Link from 'next/link';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, fmt, Empty } from '@/components/admin/ui';
import { RecordForm } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

const STATUSES = ['new', 'in_progress', 'closed', 'spam'];

export default async function SubmissionsPage({ searchParams }: { searchParams: Promise<{ status?: string; edit?: string }> }) {
  const sp = await searchParams;
  const status = sp.status ?? 'new';
  const { supabase } = await requireStaff('editor');
  const [{ data }, { data: staff }] = await Promise.all([
    supabase.from('submissions').select('*, profiles:assigned_to(display_name)').eq('status', status).order('created_at', { ascending: false }),
    supabase.from('profiles').select('id, display_name').eq('is_active', true),
  ]);
  const editing = sp.edit ? data?.find((r) => r.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Submissions" description="Story pitches, press releases, letters, correction requests and media inquiries from the public forms." />
      <div className="mb-4 flex gap-2 text-sm">
        {STATUSES.map((s) => (
          <Link key={s} href={`?status=${s}`} className={`border px-2 py-1 ${status === s ? 'border-ink bg-ink text-paper' : 'border-rule'}`}>{s.replace('_', ' ')}</Link>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {data?.length ? (
            <Table head={['From', 'Kind', 'Subject', 'Received', 'Assigned', '']}>
              {data.map((s) => (
                <tr key={s.id} className={editing?.id === s.id ? 'bg-paper-deep' : ''}>
                  <td className="px-3 py-2">{s.name}<div className="text-meta text-muted">{s.organization}</div></td>
                  <td className="px-3 py-2"><Badge tone={s.kind === 'correction_request' ? 'accent' : 'neutral'}>{s.kind.replace(/_/g, ' ')}</Badge></td>
                  <td className="px-3 py-2">{s.subject}</td>
                  <td className="px-3 py-2 text-muted">{fmt(s.created_at)}</td>
                  <td className="px-3 py-2 text-muted">{(s.profiles as { display_name: string } | null)?.display_name ?? '—'}</td>
                  <td className="px-3 py-2 text-end"><a href={`?status=${status}&edit=${s.id}`} className="underline">Open</a></td>
                </tr>
              ))}
            </Table>
          ) : (
            <Empty>No {status.replace('_', ' ')} submissions.</Empty>
          )}
        </div>
        <div className="lg:col-span-5">
          {editing ? (
            <>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">{editing.subject ?? editing.kind}</h2>
              <div className="mb-3 border border-rule bg-surface p-3 text-sm">
                <p><strong>{editing.name}</strong> · <a href={`mailto:${editing.email}`} className="underline">{editing.email}</a>{editing.phone ? ` · ${editing.phone}` : ''}</p>
                <p className="mt-2 whitespace-pre-wrap">{editing.message}</p>
              </div>
              <RecordForm
                key={editing.id}
                table="submissions"
                record={editing}
                back={`/admin/submissions?status=${status}`}
                fields={[
                  { name: 'status', label: 'Status', type: 'select', options: STATUSES.map((s) => ({ value: s, label: s.replace('_', ' ') })) },
                  { name: 'assigned_to', label: 'Assign to', type: 'select', options: [{ value: '', label: '— nobody —' }, ...(staff ?? []).map((p) => ({ value: p.id, label: p.display_name }))] },
                  { name: 'internal_note', label: 'Internal note', type: 'textarea', span: 2 },
                ]}
              />
              {editing.kind === 'story_pitch' || editing.kind === 'press_release' ? (
                <p className="mt-3 text-sm"><Link href={`/admin/articles/new?kind=${editing.kind === 'press_release' ? 'company_news' : 'news'}`} className="underline">Start an article from this</Link> (copy the facts; never paste a press release as an article).</p>
              ) : null}
            </>
          ) : (
            <p className="text-sm text-muted">Select a submission.</p>
          )}
        </div>
      </div>
    </>
  );
}
