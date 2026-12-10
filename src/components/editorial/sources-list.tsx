import { useTranslations } from 'next-intl';
import type { Source } from '@/lib/content/types';

export function SourcesList({ sources }: { sources: Source[] }) {
  const t = useTranslations('article');
  if (!sources.length) return null;
  return (
    <section className="mt-10 border-t border-rule pt-4 font-sans" aria-labelledby="sources-heading">
      <h2 id="sources-heading" className="text-kicker font-semibold uppercase tracking-kicker text-muted">
        {t('sources')}
      </h2>
      <ol className="mt-3 list-decimal space-y-1.5 ps-5 text-sm text-ink-soft">
        {sources.map((s, i) => (
          <li key={`${s.url ?? s.title}-${i}`}>
            {s.url ? (
              <a href={s.url} rel="noopener nofollow" target="_blank" className="text-ink underline decoration-rule-strong hover:text-accent">
                {s.title}
              </a>
            ) : (
              <span className="text-ink">{s.title}</span>
            )}
            {s.publisher ? <span className="text-muted"> — {s.publisher}</span> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
