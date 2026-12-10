import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

/**
 * Slim grey bar shown under the headline of demonstration content
 * (article.isSample). The copy itself reads like ordinary reporting; this bar
 * is the only place the page says it is a sample.
 */
export function SampleNotice({ className }: { className?: string }) {
  const t = useTranslations('article');
  return (
    <div role="note" className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-rule bg-paper-deep px-3 py-2 font-sans text-meta text-ink-soft', className)}>
      <span className="shrink-0 bg-ink px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-kicker text-paper">{t('sampleLabel')}</span>
      <span>{t('sampleNotice')}</span>
    </div>
  );
}
