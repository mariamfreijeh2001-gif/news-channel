import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Author, Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { AuthorAvatar } from './author-avatar';

/** Authors index tile: portrait, role kicker, name, title, a short bio and the article count. */
export function AuthorGridCard({ author, count }: { author: Author; count?: number }) {
  const t = useTranslations('authors');
  const locale = useLocale() as Locale;
  const name = pick(locale, author, 'name') || author.name;
  const role = author.isStaff ? t('staff') : t('contributor');
  const rawTitle = pick(locale, author, 'title') || author.title;
  const title = rawTitle && rawTitle.trim().toLowerCase() !== role.toLowerCase() && !/^staff$/i.test(rawTitle.trim()) ? rawTitle : null;
  const bio = locale === 'ar' ? author.bioAr || author.bio : author.bio;
  const href = `/authors/${author.slug}`;
  return (
    <article className="flex h-full flex-col border border-rule p-5">
      <div className="flex items-start gap-4">
        <Link href={href} aria-label={name} className="shrink-0">
          <AuthorAvatar author={author} name={name} />
        </Link>
        <div className="min-w-0">
          <p className="font-sans text-kicker font-bold uppercase tracking-kicker text-accent">{role}</p>
          <h2 className="mt-1 font-sans text-lg font-extrabold leading-tight tracking-tight text-ink">
            <Link href={href} className="headline-link">
              {name}
            </Link>
          </h2>
          {title ? <p className="mt-0.5 font-sans text-meta leading-snug text-muted">{title}</p> : null}
        </div>
      </div>
      {bio ? <p className="mt-4 line-clamp-3 font-serif text-[0.9375rem] leading-snug text-ink-soft">{bio}</p> : null}
      <p className="mt-auto flex items-center justify-between gap-3 pt-4 font-sans text-meta">
        {count !== undefined ? <span className="text-muted">{t('articleCount', { count })}</span> : <span />}
        <Link href={href} className="font-semibold text-ink hover:text-accent">
          {t('viewProfile')} <span aria-hidden="true" className="inline-block rtl:rotate-180">→</span>
        </Link>
      </p>
    </article>
  );
}
