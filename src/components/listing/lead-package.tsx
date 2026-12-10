import type { ArticleSummary } from '@/lib/content/types';
import { ArticleCard } from '@/components/editorial/article-card';
import { cn } from '@/lib/utils';

/**
 * Top of a section page: the newest story large (two thirds) with the next
 * two stacked beside it (one third). Degrades to a single lead row when there
 * is only one story and to a lead plus one when there are two.
 */
export function LeadPackage({ articles, hideCategory, className }: { articles: ArticleSummary[]; hideCategory?: boolean; className?: string }) {
  const [first, ...side] = articles.slice(0, 3);
  if (!first) return null;
  if (!side.length) {
    return (
      <section className={cn('border-b border-rule py-6', className)}>
        <ArticleCard article={first} variant="lead" priority hideCategory={hideCategory} />
      </section>
    );
  }
  return (
    <section className={cn('grid gap-6 border-b border-rule py-6 lg:grid-cols-12 lg:gap-8', className)}>
      <div className="min-w-0 lg:col-span-8">
        <ArticleCard article={first} variant="standard" size="lg" priority hideCategory={hideCategory} showExcerpt />
      </div>
      <div className="flex min-w-0 flex-col divide-y divide-rule lg:col-span-4 lg:border-s lg:border-rule lg:ps-6">
        {side.map((a) => (
          <ArticleCard key={a.id} article={a} variant="horizontal" hideCategory={hideCategory} className="first:pt-0 last:pb-0" />
        ))}
      </div>
    </section>
  );
}
