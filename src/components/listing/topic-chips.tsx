import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary, Locale } from '@/lib/content/types';
import { SectionHeading } from '@/components/editorial/section-heading';
import { pick } from '@/lib/utils';

/** Counts tag occurrences across a set of stories and returns the most used. Exported for unit tests. */
export function topTopics(articles: ArticleSummary[], locale: Locale, limit = 10, exclude: string[] = []) {
  const skip = new Set(['sample-content', ...exclude]);
  const counts = new Map<string, { slug: string; name: string; n: number }>();
  for (const a of articles) {
    for (const tag of a.tags ?? []) {
      if (skip.has(tag.slug)) continue;
      const cur = counts.get(tag.slug);
      if (cur) cur.n += 1;
      else counts.set(tag.slug, { slug: tag.slug, name: pick(locale, tag, 'name') || tag.name, n: 1 });
    }
  }
  return Array.from(counts.values())
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name))
    .slice(0, limit);
}

/** Sidebar chip strip of the topics most used by the stories on the page, linking to /tags/{slug}. */
export function TopicChips({
  articles,
  title,
  limit = 10,
  exclude,
  min = 2,
}: {
  articles: ArticleSummary[];
  title: string;
  limit?: number;
  /** Tag slugs to leave out (e.g. the topic page's own tag). */
  exclude?: string[];
  /** Hide the block entirely below this many topics so thin sections never show one lonely chip. */
  min?: number;
}) {
  const locale = useLocale() as Locale;
  const topics = topTopics(articles, locale, limit, exclude);
  if (topics.length < min) return null;
  return (
    <section aria-label={title}>
      <SectionHeading title={title} size="sm" tone="ink" />
      <ul className="flex flex-wrap gap-2">
        {topics.map((tag) => (
          <li key={tag.slug}>
            <Link href={`/tags/${tag.slug}`} className="inline-block bg-paper-deep px-2.5 py-1 font-sans text-meta font-semibold text-ink hover:bg-accent hover:text-paper">
              {tag.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
