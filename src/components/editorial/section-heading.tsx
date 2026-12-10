import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export function SectionHeading({
  title,
  href,
  action,
  note,
  className,
  as: Tag = 'h2',
}: {
  title: string;
  href?: string;
  action?: string;
  note?: string;
  className?: string;
  as?: 'h2' | 'h3';
}) {
  return (
    <div className={cn('flex items-baseline justify-between gap-4 border-t-2 border-ink pt-2', className)}>
      <div className="min-w-0">
        <Tag className="font-sans text-sm font-semibold uppercase tracking-kicker">
          {href ? (
            <Link href={href} className="headline-link">
              {title}
            </Link>
          ) : (
            title
          )}
        </Tag>
        {note ? <p className="mt-1 font-sans text-meta text-muted">{note}</p> : null}
      </div>
      {href && action ? (
        <Link href={href} className="shrink-0 font-sans text-meta text-muted hover:text-accent">
          {action} →
        </Link>
      ) : null}
    </div>
  );
}
