import { cn } from '@/lib/utils';

export function Kicker({ children, className, tone = 'accent' }: { children: React.ReactNode; className?: string; tone?: 'accent' | 'muted' | 'ink' }) {
  return (
    <span
      className={cn(
        'font-sans text-kicker font-semibold uppercase tracking-kicker',
        tone === 'accent' && 'text-accent',
        tone === 'muted' && 'text-muted',
        tone === 'ink' && 'text-ink',
        className,
      )}
    >
      {children}
    </span>
  );
}
