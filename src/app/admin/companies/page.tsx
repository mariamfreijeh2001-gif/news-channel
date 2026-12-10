import Link from 'next/link';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, ButtonLink } from '@/components/admin/ui';
import { Flash } from '@/components/admin/flash';

export default async function CompaniesAdminPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { supabase } = await requireStaff('writer');
  const { data } = await supabase.from('companies').select('id, name, slug, kind, status, is_affiliated, is_public, is_featured, sort_order, parent:parent_id(name)').order('sort_order');
  return (
    <>
      <Flash searchParams={searchParams} />
      <PageHeader title="Companies, products and projects" description="The directory behind /companies. Mark anything owned by the publisher as affiliated so coverage is disclosed automatically." actions={<ButtonLink href="/admin/companies/new">New profile</ButtonLink>} />
      <Table head={['Name', 'Kind', 'Status', 'Parent', 'Affiliated', 'Public', 'Featured']}>
        {(data ?? []).map((c) => (
          <tr key={c.id}>
            <td className="px-3 py-2"><Link href={`/admin/companies/${c.id}`} className="font-medium hover:text-accent">{c.name}</Link><div className="font-mono text-xs text-muted">/companies/{c.slug}</div></td>
            <td className="px-3 py-2">{c.kind}</td>
            <td className="px-3 py-2"><Badge tone={c.status === 'active' ? 'success' : 'warn'}>{c.status.replace('_', ' ')}</Badge></td>
            <td className="px-3 py-2 text-muted">{(c.parent as unknown as { name: string } | null)?.name ?? '—'}</td>
            <td className="px-3 py-2">{c.is_affiliated ? '✓' : ''}</td>
            <td className="px-3 py-2">{c.is_public ? '✓' : ''}</td>
            <td className="px-3 py-2">{c.is_featured ? '✓' : ''}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
