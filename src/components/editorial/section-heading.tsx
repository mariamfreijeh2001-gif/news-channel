import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

/**
 * Section title bar: bold uppercase title with a 3px accent bar at the start,
 * a hairline rule across, and an optional "View all" link at the end.
 */
export function SectionHeading({
  title,
  href,
  action,
  note,
  className,
  as: Tag = 'h2',
  tone = 'accent',
  size = 'md',
}: {
  title: string;
  href?: string;
  action?: string;
  note?: string;
  className?: string;
  as?: 'h2' | 'h3';
  tone?: 'accent' | 'live' | 'ink';
  size?: 'md' | 'sm';
}) {
  return (
    <div className={cn('mb-4 border-b border-rule', className)}>
      <div className="flex items-end justify-between gap-4">
        <Tag
          className={cn(
            'flex items-center gap-2 border-s-[3px] ps-2 font-sans font-extrabold uppercase leading-none tracking-[0.04em] text-ink',
            size === 'md' ? 'py-1.5 text-base md:text-lg' : 'py-1 text-sm',
            tone === 'accent' && 'border-accent',
            tone === 'live' && 'border-live',
            tone === 'ink' && 'border-ink',
          )}
        >
          {href ? (
            <Link href={href} className="headline-link">
              {title}
            </Link>
          ) : (
            title
          )}
        </Tag>
        {href && action ? (
          <Link href={href} className="shrink-0 pb-1.5 font-sans text-meta font-semibold text-muted hover:text-accent">
            {action} <span aria-hidden="true" className="rtl:inline-block rtl:rotate-180">→</span>
          </Link>
        ) : null}
      </div>
      {note ? <p className="pb-2 ps-3 font-sans text-meta text-muted">{note}</p> : null}
    </div>
  );
}
