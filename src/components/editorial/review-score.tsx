import { useTranslations } from 'next-intl';
import { cn, formatScore } from '@/lib/utils';

/**
 * Circular score badge used on review pages and cards: "8.5" large with a
 * small "/10". Latin digits in both editions so scores compare at a glance.
 */
export function ScoreBadge({ score, size = 'md', className }: { score: number | null | undefined; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const t = useTranslations('article');
  const value = formatScore(score);
  if (value == null) return null;
  const dims = size === 'lg' ? 'h-24 w-24' : size === 'md' ? 'h-16 w-16' : 'h-11 w-11';
  const text = size === 'lg' ? 'text-4xl' : size === 'md' ? 'text-2xl' : 'text-base';
  const sub = size === 'lg' ? 'text-sm' : size === 'md' ? 'text-[0.7rem]' : 'text-[0.6rem]';
  return (
    <span
      className={cn('grid shrink-0 place-items-center rounded-full bg-ink font-sans text-paper ring-4 ring-accent/90', dims, className)}
      dir="ltr"
      role="img"
      aria-label={t('reviewScoreAria', { score: value })}
    >
      <span className="flex items-baseline leading-none">
        <span className={cn('font-extrabold tabular-nums', text)}>{value}</span>
        <span className={cn('ms-0.5 font-semibold opacity-80', sub)}>/10</span>
      </span>
    </span>
  );
}

function ProsCons({ pros, cons, compact }: { pros: string[]; cons: string[]; compact?: boolean }) {
  const t = useTranslations('article');
  if (!pros.length && !cons.length) return null;
  const list = (items: string[], tone: 'pro' | 'con') =>
    items.length ? (
      <ul className={cn('space-y-1', compact ? 'text-meta' : 'text-sm')}>
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className={cn('mt-0.5 shrink-0 font-bold', tone === 'pro' ? 'text-success' : 'text-danger')}>
              {tone === 'pro' ? '+' : '−'}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-meta text-muted">—</p>
    );
  return (
    <div className={cn('grid gap-4 font-sans sm:grid-cols-2', compact ? 'mt-3' : 'mt-5 border-t border-rule pt-4')}>
      <section aria-label={t('reviewPros')}>
        <h3 className="text-kicker font-semibold uppercase tracking-kicker text-success">{t('reviewPros')}</h3>
        <div className="mt-2">{list(pros, 'pro')}</div>
      </section>
      <section aria-label={t('reviewCons')}>
        <h3 className="text-kicker font-semibold uppercase tracking-kicker text-danger">{t('reviewCons')}</h3>
        <div className="mt-2">{list(cons, 'con')}</div>
      </section>
    </div>
  );
}

/**
 * Review box: score badge, verdict line and the pros/cons columns.
 *  - `full`     sits after the standfirst at the top of a review.
 *  - `compact`  repeats the verdict at the end of the body.
 */
export function ReviewScore({
  score,
  verdict,
  pros = [],
  cons = [],
  variant = 'full',
  className,
}: {
  score: number | null | undefined;
  verdict?: string | null;
  pros?: string[];
  cons?: string[];
  variant?: 'full' | 'compact';
  className?: string;
}) {
  const t = useTranslations('article');
  if (score == null) return null;
  const compact = variant === 'compact';
  return (
    <aside className={cn('border-2 border-ink bg-surface', compact ? 'mt-10 p-4' : 'my-8 p-5 md:p-6', className)} aria-label={t('reviewVerdict')}>
      <p className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">{compact ? t('reviewVerdict') : t('reviewScoreLabel')}</p>
      <div className={cn('flex items-center gap-4', compact ? 'mt-2' : 'mt-3 gap-5')}>
        <ScoreBadge score={score} size={compact ? 'md' : 'lg'} />
        {verdict ? <p className={cn('font-serif text-ink', compact ? 'text-base leading-snug' : 'text-dek font-medium')}>{verdict}</p> : null}
      </div>
      <ProsCons pros={pros} cons={cons} compact={compact} />
    </aside>
  );
}
