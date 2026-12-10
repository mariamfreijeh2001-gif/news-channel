import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export type FilterChip = {
  key: string;
  label: string;
  href: string | { pathname: string; query?: Record<string, string> };
  active?: boolean;
  count?: number;
};

/** A labelled row of filter links; the active one is solid ink. Plain anchors, so no JavaScript is needed. */
export function FilterChips({ label, chips, className }: { label: string; chips: FilterChip[]; className?: string }) {
  if (chips.length < 2) return null;
  return (
    <div className={cn('flex flex-wrap items-center gap-x-2 gap-y-1.5 font-sans text-meta', className)} role="group" aria-label={label}>
      <span className="me-1 text-kicker font-bold uppercase tracking-kicker text-muted">{label}</span>
      {chips.map((c) => (
        <Link
          key={c.key}
          href={c.href}
          aria-current={c.active ? 'true' : undefined}
          className={cn(
            'inline-flex items-center gap-1 border px-2.5 py-1 font-semibold leading-none',
            c.active ? 'border-ink bg-ink text-white' : 'border-rule text-ink hover:border-ink',
          )}
        >
          {c.label}
          {c.count !== undefined ? <span className={cn('text-xs font-medium tabular-nums', c.active ? 'text-white/70' : 'text-muted')}>{c.count}</span> : null}
        </Link>
      ))}
    </div>
  );
}
