import { cn } from '@/lib/utils';

type Tone = 'accent' | 'muted' | 'ink' | 'live' | 'paper';

/**
 * Section label. `variant="text"` is the classic small-caps label; `variant="chip"`
 * is the solid category tag used on thumbnails and in the news lists.
 */
export function Kicker({
  children,
  className,
  tone = 'accent',
  variant = 'text',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
  variant?: 'text' | 'chip';
}) {
  if (variant === 'chip') {
    return (
      <span
        className={cn(
          'inline-flex h-5 max-w-full items-center truncate rounded-sm px-1.5 font-sans text-[0.6875rem] font-bold uppercase leading-none tracking-[0.06em]',
          tone === 'accent' && 'bg-accent text-white',
          tone === 'live' && 'bg-live text-white',
          tone === 'ink' && 'bg-ink text-white',
          tone === 'muted' && 'bg-paper-deep text-muted',
          tone === 'paper' && 'bg-white text-ink',
          className,
        )}
      >
        {children}
      </span>
    );
  }
  return (
    <span
      className={cn(
        'font-sans text-kicker font-bold uppercase tracking-kicker',
        tone === 'accent' && 'text-accent',
        tone === 'muted' && 'text-muted',
        tone === 'ink' && 'text-ink',
        tone === 'live' && 'text-live',
        tone === 'paper' && 'text-white',
        className,
      )}
    >
      {children}
    </span>
  );
}
