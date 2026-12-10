import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, fmt } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

const SLOTS = ['hero_lead', 'hero_secondary', 'editors_pick', 'featured_company', 'featured_interview', 'featured_customer_story', 'featured_video', 'sidebar'];

export default async function HomepageAdmin({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { supabase } = await requireStaff('editor');
  const [{ data: placements }, { data: articles }, { data: companies }, { data: posts }] = await Promise.all([
    supabase.from('placements').select('*, articles(title), companies(name), social_posts(title, url)').order('slot').order('locale').order('position'),
    supabase.from('articles').select('id, title, locale').eq('status', 'published').order('published_at', { ascending: false }).limit(60),
    supabase.from('companies').select('id, name').eq('is_public', true).order('name'),
    supabase.from('social_posts').select('id, title, url').eq('is_public', true).order('posted_at', { ascending: false }).limit(30),
  ]);
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Homepage" description="Pin stories, companies and posts to homepage slots. Empty slots fall back to the newest featured/published items automatically. Optional start/end times let you prepare a front page in advance." />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Table head={['Slot', 'Lang', 'Pos', 'Item', 'Window', '']}>
            {(placements ?? []).map((p) => (
              <tr key={p.id}>
                <td className="px-3 py-2">{p.slot.replace(/_/g, ' ')}</td>
                <td className="px-3 py-2">{p.locale}</td>
                <td className="px-3 py-2">{p.position}</td>
                <td className="px-3 py-2">{(p.articles as { title: string } | null)?.title ?? (p.companies as { name: string } | null)?.name ?? (p.social_posts as { title: string; url: string } | null)?.title ?? '—'}</td>
                <td className="px-3 py-2 text-meta text-muted">{p.starts_at || p.ends_at ? `${fmt(p.starts_at)} → ${fmt(p.ends_at)}` : 'always'}</td>
                <td className="px-3 py-2 text-end"><DeleteButton table="placements" id={p.id} label="Remove" /></td>
              </tr>
            ))}
          </Table>
        </div>
        <div className="lg:col-span-5">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Pin an item</h2>
          <RecordForm
            table="placements"
            fields={[
              { name: 'slot', label: 'Slot', type: 'select', options: SLOTS.map((s) => ({ value: s, label: s.replace(/_/g, ' ') })) },
              { name: 'locale', label: 'Language', type: 'select', options: [{ value: 'en', label: 'English' }, { value: 'ar', label: 'Arabic' }] },
              { name: 'article_id', label: 'Article', type: 'select', options: [{ value: '', label: '—' }, ...(articles ?? []).map((a) => ({ value: a.id, label: `${a.locale.toUpperCase()} · ${a.title}` }))], span: 2 },
              { name: 'company_id', label: 'Company', type: 'select', options: [{ value: '', label: '—' }, ...(companies ?? []).map((c) => ({ value: c.id, label: c.name }))] },
              { name: 'social_post_id', label: 'Social post', type: 'select', options: [{ value: '', label: '—' }, ...(posts ?? []).map((p) => ({ value: p.id, label: p.title ?? p.url }))] },
              { name: 'position', label: 'Position', type: 'number' },
              { name: 'starts_at', label: 'Starts', type: 'datetime' },
              { name: 'ends_at', label: 'Ends', type: 'datetime' },
            ]}
            submitLabel="Pin"
          />
          <p className="mt-2 text-meta text-muted">Exactly one of article, company or post per placement.</p>
        </div>
      </div>
    </>
  );
}
