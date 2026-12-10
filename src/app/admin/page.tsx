import Link from 'next/link';
import { requireStaff, atLeast } from '@/lib/admin/session';
import { PageHeader, Table, Badge, statusTone, fmt, Empty, Notice, ButtonLink } from '@/components/admin/ui';

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ forbidden?: string }> }) {
  const { forbidden } = await searchParams;
  const { user, supabase } = await requireStaff();
  const [mine, review, scheduled, pendingReviews, newSubs, subscribers, trending, activity] = await Promise.all([
    supabase.from('articles').select('id, title, status, updated_at, locale').eq('created_by', user.id).order('updated_at', { ascending: false }).limit(8),
    atLeast(user.role, 'editor') ? supabase.from('articles').select('id, title, status, updated_at, locale').in('status', ['in_review', 'approved']).order('updated_at', { ascending: false }).limit(8) : Promise.resolve({ data: [] }),
    supabase.from('articles').select('id, title, scheduled_for').eq('status', 'scheduled').order('scheduled_for').limit(8),
    atLeast(user.role, 'editor') ? supabase.from('reviews').select('id', { count: 'exact', head: true }).eq('status', 'pending') : Promise.resolve({ count: 0 }),
    atLeast(user.role, 'editor') ? supabase.from('submissions').select('id', { count: 'exact', head: true }).eq('status', 'new') : Promise.resolve({ count: 0 }),
    atLeast(user.role, 'editor') ? supabase.from('newsletter_subscribers').select('id', { count: 'exact', head: true }).eq('status', 'confirmed') : Promise.resolve({ count: null }),
    supabase.rpc('trending_articles', { p_locale: 'en', p_days: 7, p_limit: 5 }).then(async (r) => {
      const rows = (r.data ?? []) as { article_id: string; views: number }[];
      if (!rows.length) return { data: [] as { id: string; title: string; views: number }[] };
      const { data: arts } = await supabase.from('articles').select('id, title').in('id', rows.map((x) => x.article_id));
      return { data: rows.map((x) => ({ id: x.article_id, title: arts?.find((a) => a.id === x.article_id)?.title ?? '—', views: x.views })) };
    }),
    atLeast(user.role, 'editor') ? supabase.from('activity_logs').select('id, action, entity_type, summary, created_at').order('created_at', { ascending: false }).limit(8) : Promise.resolve({ data: [] }),
  ]);
  const stat = (label: string, value: React.ReactNode, href: string) => (
    <Link href={href} className="border border-rule p-4 hover:border-ink">
      <p className="text-[0.7rem] font-semibold uppercase tracking-kicker text-muted">{label}</p>
      <p className="mt-1 font-serif text-3xl">{value ?? '—'}</p>
    </Link>
  );
  return (
    <>
      {forbidden ? <Notice kind="error">You do not have permission for that page.</Notice> : null}
      <PageHeader title={`Good day, ${user.displayName.split(' ')[0]}`} description="What needs attention in the newsroom." actions={<ButtonLink href="/admin/articles/new">New article</ButtonLink>} />
      {atLeast(user.role, 'editor') ? (
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stat('Awaiting review', review.data?.length ?? 0, '/admin/articles?status=in_review')}
          {stat('Pending reviews & letters', pendingReviews.count ?? 0, '/admin/reviews?status=pending')}
          {stat('New submissions', newSubs.count ?? 0, '/admin/submissions?status=new')}
          {stat('Confirmed subscribers', subscribers.count ?? 0, '/admin/subscribers')}
        </div>
      ) : null}
      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Your recent drafts</h2>
          {mine.data?.length ? (
            <Table head={['Title', 'Status', 'Updated']}>
              {mine.data.map((a) => (
                <tr key={a.id}>
                  <td className="px-3 py-2">
                    <Link href={`/admin/articles/${a.id}`} className="hover:text-accent">
                      {a.title}
                    </Link>{' '}
                    <span className="text-meta text-muted">{a.locale}</span>
                  </td>
                  <td className="px-3 py-2">
                    <Badge tone={statusTone(a.status)}>{a.status.replace('_', ' ')}</Badge>
                  </td>
                  <td className="px-3 py-2 text-muted">{fmt(a.updated_at)}</td>
                </tr>
              ))}
            </Table>
          ) : (
            <Empty>No drafts yet. Start one with “New article”.</Empty>
          )}
        </section>
        {atLeast(user.role, 'editor') ? (
          <section>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Review queue</h2>
            {review.data?.length ? (
              <Table head={['Title', 'Status', 'Updated']}>
                {review.data.map((a) => (
                  <tr key={a.id}>
                    <td className="px-3 py-2">
                      <Link href={`/admin/articles/${a.id}`} className="hover:text-accent">
                        {a.title}
                      </Link>
                    </td>
                    <td className="px-3 py-2">
                      <Badge tone={statusTone(a.status)}>{a.status.replace('_', ' ')}</Badge>
                    </td>
                    <td className="px-3 py-2 text-muted">{fmt(a.updated_at)}</td>
                  </tr>
                ))}
              </Table>
            ) : (
              <Empty>Nothing waiting for review.</Empty>
            )}
          </section>
        ) : null}
        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Scheduled</h2>
          {scheduled.data?.length ? (
            <ul className="divide-y divide-rule border border-rule text-sm">
              {scheduled.data.map((a) => (
                <li key={a.id} className="flex justify-between px-3 py-2">
                  <Link href={`/admin/articles/${a.id}`} className="hover:text-accent">
                    {a.title}
                  </Link>
                  <span className="text-muted">{fmt(a.scheduled_for)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No scheduled articles.</Empty>
          )}
        </section>
        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Most read, 7 days</h2>
          {trending.data?.length ? (
            <ol className="list-decimal divide-y divide-rule border border-rule ps-8 text-sm">
              {(trending.data as { id: string; title: string; views: number }[]).map((a) => (
                <li key={a.id} className="flex justify-between py-2 pe-3">
                  <Link href={`/admin/articles/${a.id}`} className="hover:text-accent">
                    {a.title}
                  </Link>
                  <span className="text-muted">{a.views}</span>
                </li>
              ))}
            </ol>
          ) : (
            <Empty>No readership data yet.</Empty>
          )}
        </section>
        {activity.data?.length ? (
          <section className="lg:col-span-2">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Recent activity</h2>
            <ul className="divide-y divide-rule border border-rule text-sm">
              {activity.data.map((e) => (
                <li key={e.id} className="flex justify-between gap-4 px-3 py-2">
                  <span>
                    <span className="text-muted">{e.action}</span> {e.entity_type} {e.summary ? `· ${e.summary}` : ''}
                  </span>
                  <span className="shrink-0 text-muted">{fmt(e.created_at)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
