import Link from 'next/link';
import { cn } from '@/lib/utils';

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-3">
      <div>
        <h1 className="font-serif text-2xl font-semibold">{title}</h1>
        {description ? <p className="mt-1 text-sm text-ink-soft">{description}</p> : null}
      </div>
      {actions ? <div className="flex gap-2">{actions}</div> : null}
    </div>
  );
}

export const button = (variant: 'primary' | 'secondary' | 'danger' | 'ghost' = 'primary') =>
  cn(
    'inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold disabled:opacity-50',
    variant === 'primary' && 'bg-ink text-paper hover:bg-accent',
    variant === 'secondary' && 'border border-ink hover:bg-paper-deep',
    variant === 'danger' && 'border border-accent text-accent hover:bg-accent hover:text-paper',
    variant === 'ghost' && 'text-muted hover:text-accent',
  );

export function ButtonLink({ href, children, variant = 'primary' }: { href: string; children: React.ReactNode; variant?: 'primary' | 'secondary' | 'ghost' }) {
  return (
    <Link href={href} className={button(variant)}>
      {children}
    </Link>
  );
}

export const input = 'mt-1 w-full border border-rule bg-paper px-3 py-1.5 text-sm focus:border-ink focus:outline-none disabled:bg-paper-deep';

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn('block text-sm', className)}>
      <span className="font-semibold">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-meta text-muted">{hint}</span> : null}
    </label>
  );
}

export function Badge({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'accent' | 'success' | 'warn' }) {
  return (
    <span
      className={cn(
        'inline-block border px-1.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-kicker',
        tone === 'neutral' && 'border-rule text-muted',
        tone === 'accent' && 'border-accent text-accent',
        tone === 'success' && 'border-success text-success',
        tone === 'warn' && 'border-amber-700 text-amber-800',
      )}
    >
      {children}
    </span>
  );
}

export function statusTone(status: string): 'neutral' | 'accent' | 'success' | 'warn' {
  if (['published', 'confirmed', 'approved', 'sent', 'closed'].includes(status)) return 'success';
  if (['in_review', 'scheduled', 'pending', 'new', 'sending'].includes(status)) return 'warn';
  if (['changes_requested', 'rejected', 'failed', 'spam', 'bounced'].includes(status)) return 'accent';
  return 'neutral';
}

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto border border-rule">
      <table className="w-full text-sm">
        <thead className="bg-surface text-start text-[0.7rem] uppercase tracking-kicker text-muted">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3 py-2 text-start font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">{children}</tbody>
      </table>
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="border border-dashed border-rule p-6 text-center text-sm text-muted">{children}</p>;
}

export function Notice({ kind = 'info', children }: { kind?: 'info' | 'error' | 'success'; children: React.ReactNode }) {
  return <p className={cn('mb-4 border p-3 text-sm', kind === 'error' && 'border-accent text-accent', kind === 'success' && 'border-success text-success', kind === 'info' && 'border-rule text-ink-soft')}>{children}</p>;
}

export function fmt(iso?: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Qatar', dateStyle: 'medium', timeStyle: 'short' });
}
