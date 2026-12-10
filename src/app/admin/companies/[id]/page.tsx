import { notFound } from 'next/navigation';
import { requireStaff, atLeast } from '@/lib/admin/session';
import { PageHeader, Table, fmt } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

const PLATFORMS = ['website', 'linkedin', 'instagram', 'facebook', 'x', 'youtube', 'tiktok', 'threads', 'whatsapp', 'other'];

export default async function CompanyEditPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { id } = await params;
  const isNew = id === 'new';
  const { user, supabase } = await requireStaff('writer');
  const [{ data: company }, { data: all }, { data: media }] = await Promise.all([
    isNew ? Promise.resolve({ data: null }) : supabase.from('companies').select('*, company_links(*), company_updates(*), company_achievements(*), company_gallery(*, media(url, alt))').eq('id', id).maybeSingle(),
    supabase.from('companies').select('id, name').order('name'),
    supabase.from('media').select('id, url, alt').eq('kind', 'image').order('created_at', { ascending: false }).limit(200),
  ]);
  if (!isNew && !company) notFound();
  const back = isNew ? '/admin/companies' : `/admin/companies/${id}`;
  const mediaOptions = [{ value: '', label: '— none —' }, ...(media ?? []).map((m) => ({ value: m.id, label: m.alt || m.url.split('/').pop() || m.id }))];
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title={company?.name ?? 'New company profile'} description={company ? `/companies/${company.slug}` : undefined} />
      <RecordForm
        table="companies"
        record={company}
        back={isNew ? '/admin/companies' : back}
        fields={[
          { name: 'name', label: 'Name', required: true },
          { name: 'name_ar', label: 'Name (Arabic)', dir: 'rtl' },
          { name: 'slug', label: 'Slug' },
          { name: 'kind', label: 'Kind', type: 'select', options: ['holding', 'subsidiary', 'product', 'project', 'partner'].map((k) => ({ value: k, label: k })) },
          { name: 'status', label: 'Status', type: 'select', options: ['active', 'in_development', 'demo', 'retired'].map((k) => ({ value: k, label: k.replace('_', ' ') })) },
          { name: 'parent_id', label: 'Parent company', type: 'select', options: [{ value: '', label: '— none —' }, ...(all ?? []).filter((c) => c.id !== id).map((c) => ({ value: c.id, label: c.name }))] },
          { name: 'tagline', label: 'Tagline' },
          { name: 'tagline_ar', label: 'Tagline (Arabic)', dir: 'rtl' },
          { name: 'industry', label: 'Industry' },
          { name: 'specialization', label: 'Specialisation' },
          { name: 'headquarters', label: 'Headquarters' },
          { name: 'founded_year', label: 'Founded', type: 'number' },
          { name: 'website_url', label: 'Website', type: 'url' },
          { name: 'sort_order', label: 'Order', type: 'number' },
          { name: 'logo_media_id', label: 'Logo (media)', type: 'select', options: mediaOptions },
          { name: 'cover_media_id', label: 'Cover (media)', type: 'select', options: mediaOptions },
          { name: 'overview_html', label: 'Overview (HTML)', type: 'html', span: 2, hint: 'Facts only: what it does, for whom, since when. No superlatives.' },
          { name: 'overview_html_ar', label: 'Overview (Arabic HTML)', type: 'html', dir: 'rtl', span: 2 },
          { name: 'seo_title', label: 'SEO title' },
          { name: 'seo_description', label: 'Meta description' },
          { name: 'is_affiliated', label: 'Owned by / part of the publisher’s group (coverage disclosed)', type: 'checkbox' },
          { name: 'is_public', label: 'Public', type: 'checkbox' },
          { name: 'is_featured', label: 'Featured on homepage', type: 'checkbox' },
        ]}
        allowDelete={atLeast(user.role, 'editor') && !isNew}
      />
      {company ? (
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <section>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Official links</h2>
            <Table head={['Platform', 'URL', 'Verified', '']}>
              {(company.company_links as Record<string, string | boolean>[]).map((l) => (
                <tr key={String(l.id)}>
                  <td className="px-3 py-2">{String(l.platform)}</td>
                  <td className="px-3 py-2 font-mono text-xs">{String(l.url)}</td>
                  <td className="px-3 py-2">{l.is_verified ? '✓' : ''}</td>
                  <td className="px-3 py-2 text-end"><DeleteButton table="company_links" id={String(l.id)} back={back} /></td>
                </tr>
              ))}
            </Table>
            <div className="mt-3 border border-rule p-3">
              <RecordForm table="company_links" back={back} compact record={{ company_id: id }} fields={[{ name: 'company_id', label: 'Company', type: 'text' }, { name: 'platform', label: 'Platform', type: 'select', options: PLATFORMS.map((p) => ({ value: p, label: p })) }, { name: 'url', label: 'URL', required: true }, { name: 'label', label: 'Label' }, { name: 'is_verified', label: 'Verified', type: 'checkbox' }]} submitLabel="Add link" />
            </div>
          </section>
          <section>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Updates timeline</h2>
            <Table head={['Date', 'Title', 'Kind', '']}>
              {(company.company_updates as { id: string; occurred_on: string; title: string; kind: string }[]).sort((a, b) => (a.occurred_on < b.occurred_on ? 1 : -1)).map((u) => (
                <tr key={u.id}>
                  <td className="px-3 py-2 text-muted">{u.occurred_on}</td>
                  <td className="px-3 py-2">{u.title}</td>
                  <td className="px-3 py-2">{u.kind}</td>
                  <td className="px-3 py-2 text-end"><DeleteButton table="company_updates" id={u.id} back={back} /></td>
                </tr>
              ))}
            </Table>
            <div className="mt-3 border border-rule p-3">
              <RecordForm table="company_updates" back={back} record={{ company_id: id }} fields={[{ name: 'company_id', label: 'Company', type: 'text' }, { name: 'title', label: 'Title', required: true }, { name: 'title_ar', label: 'Title (Arabic)', dir: 'rtl' }, { name: 'kind', label: 'Kind', type: 'select', options: ['update', 'release', 'milestone', 'event', 'partnership'].map((k) => ({ value: k, label: k })) }, { name: 'occurred_on', label: 'Date', type: 'date' }, { name: 'link_url', label: 'Link', type: 'url' }, { name: 'body_html', label: 'Details (HTML)', type: 'html', rows: 4, span: 2 }, { name: 'is_public', label: 'Public', type: 'checkbox' }]} submitLabel="Add update" />
            </div>
          </section>
          {atLeast(user.role, 'editor') ? (
            <section>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Verified achievements</h2>
              <p className="mb-2 text-meta text-muted">Only tick “verified” with evidence you have seen (certificate, award page, filing). Unverified items are not shown publicly as verified.</p>
              <Table head={['Date', 'Title', 'Evidence', 'Verified', '']}>
                {(company.company_achievements as Record<string, string | boolean>[]).map((a) => (
                  <tr key={String(a.id)}>
                    <td className="px-3 py-2 text-muted">{String(a.achieved_on ?? '')}</td>
                    <td className="px-3 py-2">{String(a.title)}</td>
                    <td className="px-3 py-2">{a.evidence_url ? <a href={String(a.evidence_url)} className="underline" target="_blank">link</a> : '—'}</td>
                    <td className="px-3 py-2">{a.is_verified ? '✓' : ''}</td>
                    <td className="px-3 py-2 text-end"><DeleteButton table="company_achievements" id={String(a.id)} back={back} /></td>
                  </tr>
                ))}
              </Table>
              <div className="mt-3 border border-rule p-3">
                <RecordForm table="company_achievements" back={back} record={{ company_id: id }} fields={[{ name: 'company_id', label: 'Company', type: 'text' }, { name: 'title', label: 'Title', required: true }, { name: 'title_ar', label: 'Title (Arabic)', dir: 'rtl' }, { name: 'achieved_on', label: 'Date', type: 'date' }, { name: 'evidence_url', label: 'Evidence URL', type: 'url' }, { name: 'description', label: 'Description', type: 'textarea', span: 2 }, { name: 'is_verified', label: 'Verified with evidence', type: 'checkbox' }]} submitLabel="Add achievement" />
              </div>
            </section>
          ) : null}
          <section>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Gallery</h2>
            <div className="grid grid-cols-3 gap-2">
              {(company.company_gallery as { id: string; caption: string | null; media: { url: string; alt: string | null } | null }[]).map((g) => (
                <div key={g.id} className="border border-rule">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {g.media ? <img src={g.media.url} alt={g.media.alt ?? ''} className="aspect-[3/2] w-full object-cover" /> : null}
                  <div className="flex items-center justify-between px-2 py-1 text-xs"><span className="truncate">{g.caption}</span><DeleteButton table="company_gallery" id={g.id} back={back} label="×" /></div>
                </div>
              ))}
            </div>
            <div className="mt-3 border border-rule p-3">
              <RecordForm table="company_gallery" back={back} compact record={{ company_id: id }} fields={[{ name: 'company_id', label: 'Company', type: 'text' }, { name: 'media_id', label: 'Image', type: 'select', options: mediaOptions.slice(1) }, { name: 'caption', label: 'Caption' }, { name: 'sort_order', label: 'Order', type: 'number' }]} submitLabel="Add to gallery" />
            </div>
          </section>
        </div>
      ) : null}
      {company ? <p className="mt-6 text-meta text-muted">Created {fmt(company.created_at)} · updated {fmt(company.updated_at)}</p> : null}
    </>
  );
}
