import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale, Tag } from '@/lib/content/types';
import { pick } from '@/lib/utils';

export function TagList({ tags, label }: { tags: Tag[]; label?: string }) {
  const locale = useLocale() as Locale;
  if (!tags.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 font-sans text-meta">
      {label ? <span className="uppercase tracking-kicker text-muted">{label}</span> : null}
      {tags.map((t) => (
        <Link key={t.slug} href={`/tags/${t.slug}`} className="border border-rule px-2 py-0.5 text-ink hover:border-accent hover:text-accent">
          {pick(locale, t, 'name') || t.name}
        </Link>
      ))}
    </div>
  );
}
