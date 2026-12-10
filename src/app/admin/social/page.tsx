import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, fmt } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

const PLATFORMS = ['website', 'linkedin', 'instagram', 'facebook', 'x', 'youtube', 'tiktok', 'threads', 'whatsapp', 'other'];

export default async function SocialPage({ searchParams }: { searchParams: Promise<{ edit?: string; editPost?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff('editor');
  const [{ data: accounts }, { data: posts }, { data: companies }] = await Promise.all([
    supabase.from('social_accounts').select('*').order('sort_order'),
    supabase.from('social_posts').select('*').order('posted_at', { ascending: false }).limit(50),
    supabase.from('companies').select('id, name').order('name'),
  ]);
  const editing = sp.edit ? accounts?.find((c) => c.id === sp.edit) : null;
  const editingPost = sp.editPost ? posts?.find((c) => c.id === sp.editPost) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Social" description="The publication’s official channels (shown in the header/footer and in Organization structured data) and curated posts for the homepage." />
      <section className="mb-10">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Channels</h2>
        <div className="mb-4 border border-rule p-3">
          <RecordForm
            key={editing?.id ?? 'new'}
            table="social_accounts"
            record={editing}
            compact
            fields={[
              { name: 'platform', label: 'Platform', type: 'select', options: PLATFORMS.map((p) => ({ value: p, label: p })) },
              { name: 'url', label: 'URL', required: true },
              { name: 'handle', label: 'Handle' },
              { name: 'label', label: 'Label' },
              { name: 'sort_order', label: 'Order', type: 'number' },
              { name: 'show_in_header', label: 'Header', type: 'checkbox' },
              { name: 'show_in_footer', label: 'Footer', type: 'checkbox' },
            ]}
            submitLabel={editing ? 'Update' : 'Add channel'}
          />
        </div>
        <Table head={['Platform', 'URL', 'Header', 'Footer', '']}>
          {(accounts ?? []).map((a) => (
            <tr key={a.id}>
              <td className="px-3 py-2">{a.platform}</td>
              <td className="px-3 py-2 font-mono text-xs">{a.url}</td>
              <td className="px-3 py-2">{a.show_in_header ? '✓' : ''}</td>
              <td className="px-3 py-2">{a.show_in_footer ? '✓' : ''}</td>
              <td className="px-3 py-2 text-end"><a href={`?edit=${a.id}`} className="me-3 underline">Edit</a><DeleteButton table="social_accounts" id={a.id} /></td>
            </tr>
          ))}
        </Table>
      </section>
      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Curated posts</h2>
        <p className="mb-3 text-sm text-ink-soft">Paste the post URL. Optional: the official embed HTML from the platform’s “Embed” menu (only YouTube, LinkedIn, Instagram, Facebook and X iframes are kept). Featured posts appear in “From our channels” on the homepage.</p>
        <div className="mb-4 border border-rule p-3">
          <RecordForm
            key={editingPost?.id ?? 'newpost'}
            table="social_posts"
            record={editingPost}
            fields={[
              { name: 'platform', label: 'Platform', type: 'select', options: PLATFORMS.map((p) => ({ value: p, label: p })) },
              { name: 'url', label: 'Post URL', required: true },
              { name: 'title', label: 'Title / first line' },
              { name: 'posted_at', label: 'Posted at', type: 'datetime' },
              { name: 'company_id', label: 'Company', type: 'select', options: [{ value: '', label: '— publication —' }, ...(companies ?? []).map((c) => ({ value: c.id, label: c.name }))] },
              { name: 'sort_order', label: 'Order', type: 'number' },
              { name: 'embed_html', label: 'Embed HTML (optional)', type: 'html', rows: 4, span: 2 },
              { name: 'is_featured', label: 'Feature on homepage', type: 'checkbox' },
              { name: 'is_public', label: 'Public', type: 'checkbox' },
            ]}
            submitLabel={editingPost ? 'Update post' : 'Add post'}
          />
        </div>
        <Table head={['Platform', 'Post', 'Date', 'Featured', '']}>
          {(posts ?? []).map((p) => (
            <tr key={p.id}>
              <td className="px-3 py-2">{p.platform}</td>
              <td className="px-3 py-2"><a href={p.url} target="_blank" className="underline">{p.title ?? p.url}</a></td>
              <td className="px-3 py-2 text-muted">{fmt(p.posted_at)}</td>
              <td className="px-3 py-2">{p.is_featured ? '✓' : ''}</td>
              <td className="px-3 py-2 text-end"><a href={`?editPost=${p.id}`} className="me-3 underline">Edit</a><DeleteButton table="social_posts" id={p.id} /></td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}
