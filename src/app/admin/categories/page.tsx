import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table } from '@/components/admin/ui';
import { RecordForm, DeleteButton } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

const FIELDS = [
  { name: 'name', label: 'Name', required: true },
  { name: 'name_ar', label: 'Name (Arabic)', dir: 'rtl' as const },
  { name: 'slug', label: 'Slug', hint: 'Lowercase, hyphens. Changing it breaks existing URLs unless you add a redirect.' },
  { name: 'sort_order', label: 'Order', type: 'number' as const },
  { name: 'description', label: 'Description', type: 'textarea' as const },
  { name: 'description_ar', label: 'Description (Arabic)', type: 'textarea' as const, dir: 'rtl' as const },
  { name: 'seo_title', label: 'SEO title' },
  { name: 'seo_description', label: 'Meta description' },
  { name: 'show_in_nav', label: 'Show in navigation', type: 'checkbox' as const },
  { name: 'show_on_home', label: 'Show a block on the homepage', type: 'checkbox' as const },
];

export default async function CategoriesPage({ searchParams }: { searchParams: Promise<{ edit?: string; saved?: string; error?: string; deleted?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff('editor');
  const { data } = await supabase.from('categories').select('*').order('sort_order');
  const editing = sp.edit ? data?.find((c) => c.id === sp.edit) : null;
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Categories" description="Sections of the publication. Order controls the navigation and homepage." />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Table head={['Order', 'Name', 'Slug', 'Nav', 'Home', '']}>
            {(data ?? []).map((c) => (
              <tr key={c.id}>
                <td className="px-3 py-2 text-muted">{c.sort_order}</td>
                <td className="px-3 py-2">
                  {c.name} <span className="text-muted" dir="rtl">{c.name_ar}</span>
                </td>
                <td className="px-3 py-2 font-mono text-xs">/{c.slug}</td>
                <td className="px-3 py-2">{c.show_in_nav ? '✓' : ''}</td>
                <td className="px-3 py-2">{c.show_on_home ? '✓' : ''}</td>
                <td className="px-3 py-2 text-end">
                  <a href={`?edit=${c.id}`} className="me-3 underline">Edit</a>
                  <DeleteButton table="categories" id={c.id} label="Delete" />
                </td>
              </tr>
            ))}
          </Table>
        </div>
        <div className="lg:col-span-5">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">{editing ? `Edit ${editing.name}` : 'New category'}</h2>
          <RecordForm key={editing?.id ?? 'new'} table="categories" record={editing} fields={FIELDS} />
        </div>
      </div>
    </>
  );
}
