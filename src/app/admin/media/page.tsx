import { requireStaff } from '@/lib/admin/session';
import { PageHeader, fmt, Empty } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';
import { MediaUpload } from '@/components/admin/media-upload';

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ edit?: string; q?: string; page?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff();
  const page = Math.max(1, Number(sp.page ?? 1) || 1);
  const size = 48;
  let query = supabase.from('media').select('*, profiles:uploaded_by(display_name)', { count: 'exact' }).order('created_at', { ascending: false }).range((page - 1) * size, page * size - 1);
  if (sp.q) query = query.or(`alt.ilike.%${sp.q}%,caption.ilike.%${sp.q}%,credit.ilike.%${sp.q}%,path.ilike.%${sp.q}%`);
  const { data, count } = await query;
  const editing = sp.edit ? data?.find((m) => m.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Media library" description={`${count ?? 0} assets. Every image needs alt text and a credit with its licence; we only publish photographs we have the right to use.`} actions={<MediaUpload />} />
      <form className="mb-4 flex gap-2 text-sm">
        <input name="q" defaultValue={sp.q} placeholder="Search alt, caption, credit, filename" className="w-80 border border-rule bg-paper px-2 py-1" />
        <button className="border border-ink px-2 py-1">Search</button>
      </form>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {data?.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {data.map((m) => (
                <a key={m.id} href={`?edit=${m.id}${sp.q ? `&q=${sp.q}` : ''}`} className={`border ${editing?.id === m.id ? 'border-ink' : 'border-rule'} hover:border-ink`}>
                  {m.kind === 'image' ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.url} alt={m.alt ?? ''} className="aspect-[3/2] w-full object-cover" loading="lazy" />
                  ) : (
                    <div className="flex aspect-[3/2] items-center justify-center bg-paper-deep text-xs uppercase text-muted">{m.kind}</div>
                  )}
                  <div className="px-2 py-1 text-xs">
                    <p className="truncate">{m.alt || <span className="text-accent">No alt text</span>}</p>
                    <p className="truncate text-muted">{m.credit || <span className="text-accent">No credit</span>}</p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <Empty>No media yet.</Empty>
          )}
          {(count ?? 0) > size ? (
            <div className="mt-4 flex justify-between text-sm">
              {page > 1 ? <a href={`?page=${page - 1}`}>← Previous</a> : <span />}
              {page * size < (count ?? 0) ? <a href={`?page=${page + 1}`}>Next →</a> : <span />}
            </div>
          ) : null}
        </div>
        <div className="lg:col-span-4">
          {editing ? (
            <>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Asset details</h2>
              <p className="mb-2 break-all font-mono text-xs text-muted">{editing.url}</p>
              <p className="mb-3 text-meta text-muted">{editing.mime_type} · {editing.width && editing.height ? `${editing.width}×${editing.height} · ` : ''}{editing.size_bytes ? `${Math.round(editing.size_bytes / 1024)} KB · ` : ''}uploaded {fmt(editing.created_at)} by {(editing.profiles as { display_name: string } | null)?.display_name ?? '—'}</p>
              <RecordForm
                key={editing.id}
                table="media"
                record={editing}
                fields={[
                  { name: 'alt', label: 'Alt text', span: 2, required: true, hint: 'Describe what is in the picture for someone who cannot see it.' },
                  { name: 'alt_ar', label: 'Alt text (Arabic)', dir: 'rtl', span: 2 },
                  { name: 'caption', label: 'Caption', span: 2 },
                  { name: 'caption_ar', label: 'Caption (Arabic)', dir: 'rtl', span: 2 },
                  { name: 'credit', label: 'Credit', hint: 'Photographer or organisation' },
                  { name: 'license', label: 'Licence', hint: 'e.g. Company handout, CC BY 4.0, Licensed from …' },
                  { name: 'credit_url', label: 'Credit URL', type: 'url' },
                  { name: 'source_url', label: 'Source URL', type: 'url' },
                  { name: 'tags', label: 'Tags (comma-separated)', span: 2 },
                ]}
              />
              <div className="mt-2"><DeleteButton table="media" id={editing.id} /></div>
            </>
          ) : (
            <p className="text-sm text-muted">Select an asset to edit its caption, credit and licence.</p>
          )}
        </div>
      </div>
    </>
  );
}
