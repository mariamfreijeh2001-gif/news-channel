import Link from 'next/link';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, fmt, Empty } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

const KINDS = ['customer_review', 'testimonial', 'success_story', 'letter_of_appreciation', 'partner_recommendation', 'product_feedback', 'customer_interview', 'letter_to_editor', 'media_coverage'];
const STATUSES = ['pending', 'approved', 'published', 'rejected', 'archived'];

export default async function ReviewsAdminPage({ searchParams }: { searchParams: Promise<{ status?: string; edit?: string }> }) {
  const sp = await searchParams;
  const status = sp.status ?? 'pending';
  const { supabase } = await requireStaff('editor');
  const [{ data }, { data: companies }] = await Promise.all([
    supabase.from('reviews').select('*, companies(name)').eq('status', status).order('submitted_at', { ascending: false }),
    supabase.from('companies').select('id, name').order('name'),
  ]);
  const editing = sp.edit ? data?.find((r) => r.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Reviews, testimonials and letters" description="Nothing here is public until it is verified and published by an editor. Verification means you contacted the author and confirmed the words are theirs." />
      <div className="mb-4 flex gap-2 text-sm">
        {STATUSES.map((s) => (
          <Link key={s} href={`?status=${s}`} className={`border px-2 py-1 ${status === s ? 'border-ink bg-ink text-paper' : 'border-rule'}`}>{s}</Link>
        ))}
        <Link href="?status=pending&edit=new" className="ms-auto border border-ink px-2 py-1 font-semibold">Add manually (e.g. a signed letter)</Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {data?.length ? (
            <Table head={['Author', 'Kind', 'Company', 'Submitted', 'Verified', '']}>
              {data.map((r) => (
                <tr key={r.id} className={editing?.id === r.id ? 'bg-paper-deep' : ''}>
                  <td className="px-3 py-2">
                    {r.author_name}
                    <div className="text-meta text-muted">{r.author_title}{r.author_organization ? `, ${r.author_organization}` : ''}</div>
                  </td>
                  <td className="px-3 py-2">{r.kind.replace(/_/g, ' ')}</td>
                  <td className="px-3 py-2">{(r.companies as { name: string } | null)?.name ?? '—'}</td>
                  <td className="px-3 py-2 text-muted">{fmt(r.submitted_at)}</td>
                  <td className="px-3 py-2"><Badge tone={r.is_verified ? 'success' : 'warn'}>{r.is_verified ? 'verified' : 'unverified'}</Badge></td>
                  <td className="px-3 py-2 text-end"><a href={`?status=${status}&edit=${r.id}`} className="underline">Review</a></td>
                </tr>
              ))}
            </Table>
          ) : (
            <Empty>No {status} items.</Empty>
          )}
        </div>
        <div className="lg:col-span-5">
          {editing || sp.edit === 'new' ? (
            <>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">{editing ? 'Moderate' : 'Add a verified item'}</h2>
              {editing ? (
                <blockquote className="mb-3 border-s-2 border-accent bg-surface p-3 text-sm">
                  <p className="italic">“{editing.body}”</p>
                  <p className="mt-2 text-meta text-muted">Email (private): {editing.author_email ?? '—'} · consent at submission: {editing.consent_to_publish ? 'yes' : 'no'} · source: {editing.source}</p>
                </blockquote>
              ) : null}
              <RecordForm
                key={editing?.id ?? 'new'}
                table="reviews"
                record={editing}
                back={`/admin/reviews?status=${status}`}
                fields={[
                  { name: 'kind', label: 'Kind', type: 'select', options: KINDS.map((k) => ({ value: k, label: k.replace(/_/g, ' ') })) },
                  { name: 'locale', label: 'Language', type: 'select', options: [{ value: 'en', label: 'English' }, { value: 'ar', label: 'Arabic' }] },
                  { name: 'author_name', label: 'Author name', required: true },
                  { name: 'author_email', label: 'Author email (never shown)', type: 'email' },
                  { name: 'author_title', label: 'Title / role' },
                  { name: 'author_organization', label: 'Organisation' },
                  { name: 'company_id', label: 'About company', type: 'select', options: [{ value: '', label: '— none —' }, ...(companies ?? []).map((c) => ({ value: c.id, label: c.name }))] },
                  { name: 'rating', label: 'Rating 1–5', type: 'number' },
                  { name: 'headline', label: 'Headline', span: 2 },
                  { name: 'body', label: 'Text (as written by the author; fix typos only)', type: 'textarea', rows: 6, span: 2, required: true },
                  { name: 'external_url', label: 'External URL (media coverage)', type: 'url' },
                  { name: 'external_outlet', label: 'Outlet' },
                  { name: 'verification_note', label: 'How was this verified? (internal)', type: 'textarea', span: 2, hint: 'e.g. “Phoned the author on 12 Dec; confirmed wording and consent to use name and company.”' },
                  { name: 'status', label: 'Status', type: 'select', options: STATUSES.map((s) => ({ value: s, label: s })) },
                  { name: 'sort_order', label: 'Order', type: 'number' },
                  { name: 'consent_to_publish', label: 'Author consented to publication with name', type: 'checkbox' },
                  { name: 'is_verified', label: 'Verified by an editor', type: 'checkbox' },
                  { name: 'is_featured', label: 'Feature on homepage', type: 'checkbox' },
                ]}
                submitLabel="Save"
              />
              {editing ? <div className="mt-2"><DeleteButton table="reviews" id={editing.id} back={`/admin/reviews?status=${status}`} /></div> : null}
              <p className="mt-3 text-meta text-muted">Publishing requires both consent and verification; the database refuses to show unverified items publicly.</p>
            </>
          ) : (
            <p className="text-sm text-muted">Select an item to moderate.</p>
          )}
        </div>
      </div>
    </>
  );
}
