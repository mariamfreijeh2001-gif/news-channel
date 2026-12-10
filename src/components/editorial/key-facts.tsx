import { useTranslations } from 'next-intl';
import type { KeyFact } from '@/lib/content/types';

export function KeyFacts({ facts }: { facts: KeyFact[] }) {
  const t = useTranslations('article');
  if (!facts.length) return null;
  return (
    <aside className="my-8 border-y-2 border-ink py-4 font-sans">
      <h2 className="text-kicker font-semibold uppercase tracking-kicker text-muted">{t('keyFacts')}</h2>
      <dl className="mt-3 grid gap-4 sm:grid-cols-2">
        {facts.map((f) => (
          <div key={f.label} className="border-s border-rule ps-3">
            <dd className="font-serif text-3xl font-medium leading-none text-ink tabular-nums">{f.value}</dd>
            <dt className="mt-1.5 text-sm text-ink-soft">{f.label}</dt>
            {f.source ? <p className="mt-1 text-meta text-muted">{f.source}</p> : null}
          </div>
        ))}
      </dl>
    </aside>
  );
}
