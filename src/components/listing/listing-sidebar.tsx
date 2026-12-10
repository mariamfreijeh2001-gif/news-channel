import type { ArticleSummary, SiteSettings } from '@/lib/content/types';
import { MostRead } from '@/components/home/most-read';
import { NewsletterBox } from '@/components/home/newsletter-box';
import { TopicChips } from './topic-chips';
import { cn } from '@/lib/utils';

/**
 * The right-hand (end-side) column shared by every index page: most read,
 * an optional topic strip, the newsletter box and any extra blocks.
 */
export function ListingSidebar({
  trending,
  settings,
  topics,
  source,
  children,
  className,
}: {
  trending: ArticleSummary[];
  settings: SiteSettings;
  topics?: { articles: ArticleSummary[]; title: string; exclude?: string[] };
  source: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <aside className={cn('flex min-w-0 flex-col gap-8 lg:col-span-4 lg:border-s lg:border-rule lg:ps-8', className)}>
      <MostRead articles={trending} />
      {topics ? <TopicChips articles={topics.articles} title={topics.title} exclude={topics.exclude} /> : null}
      <NewsletterBox settings={settings} source={source} />
      {children}
    </aside>
  );
}
