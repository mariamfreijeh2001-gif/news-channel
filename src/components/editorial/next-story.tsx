import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { ArticleSummary } from '@/lib/content/types';
import { articlePath, cn } from '@/lib/utils';
import { CoverImage } from '@/components/ui/cover-image';
import { ArticleChips } from '@/components/editorial/article-card';
import { Byline } from '@/components/editorial/byline';

/**
 * "Next story" hand-off at the foot of the story column: the whole block is a
 * link to the next (older) story in the section, with a thumbnail, the chips
 * and the headline. The arrow flips in RTL.
 */
export function NextStory({ article, className }: { article: ArticleSummary; className?: string }) {
  const t = useTranslations('article');
  const href = articlePath(article);
  return (
    <section aria-label={t('nextStory')} className={cn('border-t-2 border-ink pt-4', className)}>
      <Link href={href} className="group grid grid-cols-[1fr_auto] items-start gap-4 sm:grid-cols-[1fr_10rem] sm:gap-6" aria-label={`${t('nextStory')}: ${article.title}`}>
        <div className="min-w-0">
          <p className="font-sans text-kicker font-bold uppercase tracking-kicker text-accent">
            {t('nextStory')} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5">→</span>
          </p>
          <ArticleChips article={article} className="mt-2.5" />
          <h2 className="mt-1.5 font-sans text-xl font-extrabold leading-tight tracking-tight text-ink group-hover:text-accent md:text-2xl">{article.title}</h2>
          {article.excerpt ? <p className="mt-2 hidden font-serif text-[0.9375rem] leading-snug text-ink-soft sm:line-clamp-2">{article.excerpt}</p> : null}
          <Byline article={article} showAuthor={false} showReading className="mt-2" />
        </div>
        <CoverImage media={article.cover} alt="" placeholder aspect="4/3" sizes="160px" className="w-24 sm:w-40" />
      </Link>
    </section>
  );
}
