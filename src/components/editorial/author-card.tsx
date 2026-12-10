import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AuthorSummary, Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';

export function AuthorCard({ author, bio }: { author: AuthorSummary & { bio?: string | null; bioAr?: string | null }; bio?: string | null }) {
  const t = useTranslations('article');
  const locale = useLocale() as Locale;
  const text = bio ?? pick(locale, author, 'bio');
  return (
    <section className="mt-10 flex gap-4 border-t border-rule pt-5" aria-label={t('aboutAuthor')}>
      {author.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={author.avatarUrl} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover" />
      ) : (
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-paper-deep font-serif text-xl text-muted" aria-hidden="true">
          {author.name.slice(0, 1)}
        </span>
      )}
      <div className="font-sans">
        <p className="text-kicker font-semibold uppercase tracking-kicker text-muted">{t('aboutAuthor')}</p>
        <h2 className="mt-1 font-serif text-lg font-medium">
          <Link href={`/authors/${author.slug}`} className="headline-link">
            {pick(locale, author, 'name') || author.name}
          </Link>
        </h2>
        {author.title ? <p className="text-meta text-muted">{pick(locale, author, 'title') || author.title}</p> : null}
        {text ? <p className="mt-2 max-w-prose text-sm text-ink-soft">{text}</p> : null}
      </div>
    </section>
  );
}
