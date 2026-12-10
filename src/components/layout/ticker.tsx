import { Link } from '@/i18n/navigation';
import type { ArticleSummary } from '@/lib/content/types';
import { articlePath } from '@/lib/utils';

/**
 * Trending ticker for the header utility bar: a red label chip followed by
 * the latest headlines as a CSS marquee. The items are rendered twice so the
 * -50% translate loops seamlessly (the copies are aria-hidden and skipped by
 * the tab order). Direction and reduced-motion behaviour live in globals.css
 * (.ticker-*): with reduced motion only the first headline is shown.
 */
export function Ticker({ items, label }: { items: ArticleSummary[]; label: string }) {
  if (!items.length) return null;
  const copies = [false, true];
  return (
    <div className="ticker min-w-0 flex-1 gap-3" aria-label={label}>
      <span className="flex-none bg-live px-2 py-[3px] font-sans text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-white">
        {label}
      </span>
      <div className="ticker-viewport font-sans text-xs font-medium">
        <ul className="ticker-track">
          {copies.flatMap((dup) =>
            items.map((a) => (
              <li
                key={`${dup ? 'dup-' : ''}${a.id}`}
                className="ticker-item"
                aria-hidden={dup || undefined}
              >
                <Link
                  href={articlePath(a)}
                  className="text-white/85 hover:text-white hover:underline"
                  tabIndex={dup ? -1 : undefined}
                >
                  {a.title}
                </Link>
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  );
}
