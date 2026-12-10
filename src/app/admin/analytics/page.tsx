import Link from 'next/link';
import { requireStaff } from '@/lib/admin/session';
import { PageHeader, Table, Empty } from '@/components/admin/ui';

function sinceDate(days: number) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

export default async function AnalyticsPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const { days: d } = await searchParams;
  const days = [7, 30, 90].includes(Number(d)) ? Number(d) : 30;
  const { supabase } = await requireStaff('writer');
  const since = sinceDate(days);
  const [{ data: stats }, { data: referrers }, { data: devices }, { data: daily }] = await Promise.all([
    supabase.from('article_daily_stats').select('article_id, views, visitors, articles(title, locale, slug, disclosure)').gte('day', since),
    supabase.from('page_views').select('referrer_host').gte('viewed_at', `${since}T00:00:00Z`).not('referrer_host', 'is', null).limit(5000),
    supabase.from('page_views').select('device').gte('viewed_at', `${since}T00:00:00Z`).limit(5000),
    supabase.from('article_daily_stats').select('day, views').gte('day', since),
  ]);
  const byArticle = new Map<string, { title: string; locale: string; views: number; visitors: number; disclosure: string }>();
  for (const s of stats ?? []) {
    const a = s.articles as unknown as { title: string; locale: string; disclosure: string } | null;
    const e = byArticle.get(s.article_id) ?? { title: a?.title ?? '—', locale: a?.locale ?? '', disclosure: a?.disclosure ?? 'none', views: 0, visitors: 0 };
    e.views += s.views;
    e.visitors += s.visitors;
    byArticle.set(s.article_id, e);
  }
  const top = [...byArticle.entries()].sort((a, b) => b[1].views - a[1].views).slice(0, 25);
  const count = (rows: Record<string, unknown>[] | null, key: string) => {
    const m = new Map<string, number>();
    for (const r of rows ?? []) m.set(String(r[key] ?? '—'), (m.get(String(r[key] ?? '—')) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
  };
  const perDay = new Map<string, number>();
  for (const r of daily ?? []) perDay.set(r.day, (perDay.get(r.day) ?? 0) + r.views);
  const series = [...perDay.entries()].sort();
  const max = Math.max(1, ...series.map((x) => x[1]));
  const total = series.reduce((s, x) => s + x[1], 0);
  return (
    <>
      <PageHeader title="Readership" description="First-party counts: one view per page load, one visitor per article per day. No cookies. Bots are excluded. Google Analytics, if enabled, reports separately." actions={<div className="flex gap-1 text-sm">{[7, 30, 90].map((n) => <Link key={n} href={`?days=${n}`} className={`border px-2 py-1 ${days === n ? 'bg-ink text-paper' : 'border-rule'}`}>{n}d</Link>)}</div>} />
      <section className="mb-8 border border-rule p-4">
        <p className="text-sm text-muted">Article views, last {days} days · total {total.toLocaleString('en-GB')}</p>
        {series.length ? (
          <svg viewBox={`0 0 ${Math.max(series.length, 1) * 10} 120`} className="mt-2 h-32 w-full" preserveAspectRatio="none" role="img" aria-label="Daily article views">
            {series.map(([day, v], i) => (
              <rect key={day} x={i * 10 + 1} y={110 - (v / max) * 100} width="8" height={(v / max) * 100 + 0.5} fill="#8a1538">
                <title>{day}: {v}</title>
              </rect>
            ))}
          </svg>
        ) : (
          <Empty>No views recorded yet.</Empty>
        )}
      </section>
      <div className="grid gap-8 lg:grid-cols-12">
        <section className="lg:col-span-8">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Top articles</h2>
          {top.length ? (
            <Table head={['Article', 'Views', 'Visitors']}>
              {top.map(([id, a]) => (
                <tr key={id}>
                  <td className="px-3 py-2"><Link href={`/admin/articles/${id}`} className="hover:text-accent">{a.title}</Link> <span className="text-meta text-muted">{a.locale}{a.disclosure === 'owned' ? ' · owned' : ''}</span></td>
                  <td className="px-3 py-2">{a.views}</td>
                  <td className="px-3 py-2">{a.visitors}</td>
                </tr>
              ))}
            </Table>
          ) : (
            <Empty>No article views yet.</Empty>
          )}
        </section>
        <section className="space-y-6 lg:col-span-4">
          <div>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Referrers (sample)</h2>
            <ul className="divide-y divide-rule border border-rule text-sm">{count(referrers, 'referrer_host').map(([k, v]) => <li key={k} className="flex justify-between px-3 py-1"><span>{k}</span><span className="text-muted">{v}</span></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-kicker">Devices (sample)</h2>
            <ul className="divide-y divide-rule border border-rule text-sm">{count(devices, 'device').map(([k, v]) => <li key={k} className="flex justify-between px-3 py-1"><span>{k}</span><span className="text-muted">{v}</span></li>)}</ul>
          </div>
        </section>
      </div>
    </>
  );
}
