import { cn } from '@/lib/utils';

/**
 * Index-page title bar: a bold sans headline with a 4px accent bar at the
 * start, an optional small-caps kicker above it ("Topic", "Search"), a serif
 * description underneath and a slot at the end for a feed link or a count.
 * `children` renders below the rule for forms and filter chips.
 */
export function ListingTitleBar({
  kicker,
  title,
  description,
  aside,
  children,
  className,
}: {
  kicker?: string;
  title: string;
  description?: string | null;
  aside?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn('mt-4 border-b border-rule pb-4 md:mt-6', className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="border-s-4 border-accent ps-3">
          {kicker ? <p className="mb-1 font-sans text-kicker font-bold uppercase tracking-kicker text-accent">{kicker}</p> : null}
          <h1 className="font-sans text-3xl font-extrabold leading-none tracking-tight text-ink md:text-4xl">{title}</h1>
        </div>
        {aside ? <div className="font-sans text-meta font-semibold text-muted">{aside}</div> : null}
      </div>
      {description ? <p className="mt-3 max-w-2xl font-serif text-dek leading-snug text-ink-soft">{description}</p> : null}
      {children}
    </header>
  );
}
