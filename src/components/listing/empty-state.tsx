import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

/** Centered "nothing here" box with a line of suggested links (sections, latest). */
export function EmptyState({
  title,
  body,
  links = [],
  className,
}: {
  title: string;
  body?: string;
  links?: { href: string; label: string }[];
  className?: string;
}) {
  return (
    <div className={cn('border border-rule bg-paper-deep/60 px-6 py-12 text-center', className)}>
      <p className="font-serif text-dek text-ink">{title}</p>
      {body ? <p className="mt-2 font-sans text-meta text-muted">{body}</p> : null}
      {links.length ? (
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-block border border-rule bg-paper px-3 py-1.5 font-sans text-meta font-semibold text-ink hover:border-accent hover:text-accent">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
