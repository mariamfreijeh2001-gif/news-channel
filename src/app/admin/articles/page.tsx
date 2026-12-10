import Link from 'next/link';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Badge, statusTone, fmt, Empty, ButtonLink, Notice } from '@/components/admin/ui';

const STATUSES = ['all', 'draft', 'in_review', 'changes_requested', 'approved', 'scheduled', 'published', 'archived'];

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; locale?: string; page?: string; deleted?: string }> }) {
  const { status = 'all', q = '', locale = '', page: pageParam, deleted } = await searchParams;
  const { supabase } = await requireStaff();
  const page = Math.max(1, Number(pageParam ?? 1) || 1);
  const pageSize = 30;
  let query = supabase
    .from('articles')
    .select('id, title, slug, status, locale, kind, disclosure, published_at, scheduled_for, updated_at, word_count, categories(name), article_authors(authors(name))', { count: 'exact' })
    .order('updated_at', { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);
  if (status !== 'all') query = query.eq('status', status);
  if (locale) query = query.eq('locale', locale);
  if (q) query = query.ilike('title', `%${q}%`);
  const { data, count } = await query;
  const pageCount = Math.max(1, Math.ceil((count ?? 0) / pageSize));
  const qs = (patch: Record<string, string>) => {
    const p = new URLSearchParams({ status, q, locale, ...patch });
    for (const [k, v] of [...p.entries()]) if (!v) p.delete(k);
    return `/admin/articles?${p.toString()}`;
  };
  return (
    <>
      {deleted ? <Notice kind="success">Article deleted.</Notice> : null}
      <PageHeader title="Articles" description={`${count ?? 0} articles`} actions={<ButtonLink href="/admin/articles/new">New article</ButtonLink>} />
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        {STATUSES.map((s) => (
          <Link key={s} href={qs({ status: s, page: '' })} className={`border px-2 py-1 ${status === s ? 'border-ink bg-ink text-paper' : 'border-rule hover:border-ink'}`}>
            {s.replace('_', ' ')}
          </Link>
        ))}
        <form className="ms-auto flex gap-2" action="/admin/articles">
          <input type="hidden" name="status" value={status} />
          <select name="locale" defaultValue={locale} className="border border-rule bg-paper px-2 py-1">
            <option value="">EN + AR</option>
            <option value="en">English</option>
            <option value="ar">Arabic</option>
          </select>
          <input name="q" defaultValue={q} placeholder="Search titles" className="border border-rule bg-paper px-2 py-1" />
          <button className="border border-ink px-2 py-1">Filter</button>
        </form>
      </div>
      {data?.length ? (
        <Table head={['Title', 'Section', 'Byline', 'Status', 'Date', 'Words']}>
          {data.map((a) => {
            const cat = a.categories as unknown as { name: string } | null;
            const authors = (a.article_authors as unknown as { authors: { name: string } | null }[]).map((x) => x.authors?.name).filter(Boolean);
            return (
              <tr key={a.id}>
                <td className="px-3 py-2">
                  <Link href={`/admin/articles/${a.id}`} className="font-medium hover:text-accent">
                    {a.title}
                  </Link>
                  <div className="text-meta text-muted">
                    {a.locale.toUpperCase()} · {a.kind.replace('_', ' ')}
                    {a.disclosure !== 'none' ? ` · ${a.disclosure}` : ''}
                  </div>
                </td>
                <td className="px-3 py-2">{cat?.name ?? '—'}</td>
                <td className="px-3 py-2">{authors.join(', ') || '—'}</td>
                <td className="px-3 py-2">
                  <Badge tone={statusTone(a.status)}>{a.status.replace('_', ' ')}</Badge>
                </td>
                <td className="px-3 py-2 text-muted">{fmt(a.status === 'scheduled' ? a.scheduled_for : a.published_at ?? a.updated_at)}</td>
                <td className="px-3 py-2 text-muted">{a.word_count}</td>
              </tr>
            );
          })}
        </Table>
      ) : (
        <Empty>No articles match.</Empty>
      )}
      {pageCount > 1 ? (
        <div className="mt-4 flex justify-between text-sm">
          {page > 1 ? <Link href={qs({ page: String(page - 1) })}>← Previous</Link> : <span />}
          <span className="text-muted">
            Page {page} of {pageCount}
          </span>
          {page < pageCount ? <Link href={qs({ page: String(page + 1) })}>Next →</Link> : <span />}
        </div>
      ) : null}
    </>
  );
}
