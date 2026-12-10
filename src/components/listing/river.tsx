import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { SectionHeading } from '@/components/editorial/section-heading';
import { cn } from '@/lib/utils';

/**
 * The chronological list that fills the main column of every index page:
 * horizontal cards (thumbnail on the start side, chips, headline, one-line
 * excerpt, author and relative time) separated by hairlines.
 */
export function River({
  articles,
  title,
  href,
  action,
  hideCategory,
  tone = 'accent',
  variant = 'horizontal',
  className,
}: {
  articles: ArticleSummary[];
  title?: string;
  href?: string;
  action?: string;
  hideCategory?: boolean;
  tone?: 'accent' | 'live' | 'ink';
  variant?: 'horizontal' | 'thumb';
  className?: string;
}) {
  if (!articles.length) return null;
  return (
    <section className={cn('min-w-0', className)} aria-label={title}>
      {title ? <SectionHeading title={title} href={href} action={action} tone={tone} /> : null}
      <div className="divide-y divide-rule">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} variant={variant} hideCategory={hideCategory} />
        ))}
      </div>
    </section>
  );
}
