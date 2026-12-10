import { notFound } from 'next/navigation';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader } from '@/components/admin/ui';
import { RecordForm } from '@/components/admin/record-form';
import { Flash } from '@/components/admin/flash';

export default async function PageEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { id } = await params;
  const isNew = id === 'new';
  const { supabase } = await requireStaff('editor');
  const { data: page } = isNew ? { data: null } : await supabase.from('pages').select('*').eq('id', id).maybeSingle();
  if (!isNew && !page) notFound();
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title={page?.title ?? 'New page'} description={page ? `/${page.locale === 'ar' ? 'ar/' : ''}about/${page.slug}` : undefined} />
      <RecordForm
        table="pages"
        record={page}
        back={isNew ? '/admin/pages' : `/admin/pages/${id}`}
        fields={[
          { name: 'title', label: 'Title', required: true },
          { name: 'slug', label: 'Slug', required: true, hint: 'Same slug in both languages links the translations.' },
          { name: 'locale', label: 'Language', type: 'select', options: [{ value: 'en', label: 'English' }, { value: 'ar', label: 'Arabic' }] },
          { name: 'status', label: 'Status', type: 'select', options: [{ value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }] },
          { name: 'subtitle', label: 'Subtitle', span: 2 },
          { name: 'body_html', label: 'Body (HTML)', type: 'html', rows: 24, span: 2 },
          { name: 'seo_title', label: 'SEO title' },
          { name: 'seo_description', label: 'Meta description' },
          { name: 'sort_order', label: 'Order', type: 'number' },
          { name: 'show_in_footer', label: 'Show in footer', type: 'checkbox' },
        ]}
        allowDelete={!isNew}
      />
    </>
  );
}
