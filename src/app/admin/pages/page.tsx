import Link from 'next/link';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, statusTone, fmt, ButtonLink } from '@/components/admin/ui';
import { Flash } from '@/components/admin/flash';

export default async function PagesAdmin({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { supabase } = await requireStaff('editor');
  const { data } = await supabase.from('pages').select('id, slug, locale, title, status, show_in_footer, sort_order, updated_at').order('sort_order').order('locale');
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Pages" description="About, editorial standards, ownership, corrections policy, privacy, terms, contact and submission copy. Served at /about/{slug}." actions={<ButtonLink href="/admin/pages/new">New page</ButtonLink>} />
      <Table head={['Title', 'Slug', 'Lang', 'Status', 'Footer', 'Updated']}>
        {(data ?? []).map((p) => (
          <tr key={p.id}>
            <td className="px-3 py-2"><Link href={`/admin/pages/${p.id}`} className="font-medium hover:text-accent">{p.title}</Link></td>
            <td className="px-3 py-2 font-mono text-xs">{p.slug}</td>
            <td className="px-3 py-2">{p.locale}</td>
            <td className="px-3 py-2"><Badge tone={statusTone(p.status)}>{p.status}</Badge></td>
            <td className="px-3 py-2">{p.show_in_footer ? '✓' : ''}</td>
            <td className="px-3 py-2 text-muted">{fmt(p.updated_at)}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
