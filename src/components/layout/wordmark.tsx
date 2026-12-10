import type { Locale } from '@/lib/content/types';
import { cn } from '@/lib/utils';

/**
 * The brand lockup: a filled maroon square carrying the "WT" monogram, then
 * the publication name in a heavy grotesque set two-tone (first word(s) in
 * ink, last word in maroon). Rendered as HTML text rather than an image so it
 * scales, copies, and is read by assistive technology. The Arabic edition
 * sets the name in Noto Kufi with a looser line-height so ascenders and
 * descenders never clip. `inverted` is for dark surfaces (footer).
 */
export function Wordmark({
  locale,
  name,
  size = 'lg',
  inverted = false,
}: {
  locale: Locale;
  name: string;
  size?: 'lg' | 'sm';
  inverted?: boolean;
}) {
  const words = name.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : null;
  const head = words.join(' ');
  const isAr = locale === 'ar';
  const lg = size === 'lg';

  return (
    <span className={cn('inline-flex items-center', lg ? 'gap-2.5 md:gap-3' : 'gap-2')}>
      <span
        aria-hidden="true"
        className={cn(
          'grid flex-none place-items-center bg-accent font-sans font-bold leading-none text-white',
          lg
            ? 'h-10 w-10 text-[1.05rem] tracking-[-0.06em] md:h-12 md:w-12 md:text-[1.25rem]'
            : 'h-8 w-8 text-[0.85rem] tracking-[-0.06em]',
        )}
      >
        WT
      </span>
      <span
        className={cn(
          'whitespace-nowrap',
          isAr
            ? cn(
                'font-bold leading-[1.35]',
                lg ? 'text-[1.6rem] md:text-[2.1rem]' : 'text-[1.25rem]',
              )
            : cn(
                'font-sans font-extrabold uppercase leading-none tracking-[-0.03em]',
                lg ? 'text-[1.55rem] md:text-[2.05rem]' : 'text-[1.2rem]',
              ),
          inverted ? 'text-white' : 'text-ink',
        )}
        style={isAr ? { fontFamily: 'var(--font-arabic-sans)' } : undefined}
      >
        {head}
        {last ? (
          <>
            {' '}
            <span className={inverted ? 'text-accent-soft' : 'text-accent'}>{last}</span>
          </>
        ) : null}
      </span>
    </span>
  );
}
