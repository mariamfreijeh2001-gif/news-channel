import { useLocale, useTranslations } from 'next-intl';
import type { Author, Locale } from '@/lib/content/types';
import { pick } from '@/lib/utils';
import { SocialIcon } from '@/components/ui/social-icon';
import { AuthorAvatar } from './author-avatar';

/** Author page header card: portrait, role, name, title, bio, social links and the article count. */
export function AuthorHeader({ author, count }: { author: Author; count: number }) {
  const t = useTranslations('authors');
  const locale = useLocale() as Locale;
  const name = pick(locale, author, 'name') || author.name;
  const role = author.isStaff ? t('staff') : t('contributor');
  const rawTitle = pick(locale, author, 'title') || author.title;
  // Seed data sometimes stores the role itself as the title; do not print it twice.
  const title = rawTitle && rawTitle.trim().toLowerCase() !== role.toLowerCase() && !/^staff$/i.test(rawTitle.trim()) ? rawTitle : null;
  const bio = locale === 'ar' ? author.bioAr || author.bio : author.bio;
  const hasLinks = author.links.length > 0 || !!author.emailPublic;
  return (
    <header className="mt-4 border-b border-rule pb-6 md:mt-6">
      <div className="flex flex-col gap-5 border border-rule bg-paper-deep/50 p-5 sm:flex-row sm:items-start sm:gap-6 md:p-7">
        <AuthorAvatar author={author} name={name} size="lg" />
        <div className="min-w-0 flex-1">
          <p className="font-sans text-kicker font-bold uppercase tracking-kicker text-accent">{role}</p>
          <h1 className="mt-1 font-sans text-3xl font-extrabold leading-none tracking-tight text-ink md:text-4xl">{name}</h1>
          {title ? <p className="mt-2 font-sans text-base text-muted">{title}</p> : null}
          {bio ? <p className="mt-3 max-w-2xl font-serif text-dek leading-snug text-ink-soft">{bio}</p> : null}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-meta">
            <span className="font-semibold text-ink">{t('articleCount', { count })}</span>
            {hasLinks ? (
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {author.links.map((lnk) => (
                  <li key={lnk.url}>
                    <a href={lnk.url} rel="me noopener" target="_blank" className="inline-flex items-center gap-1.5 text-muted hover:text-accent">
                      <SocialIcon platform={lnk.platform} className="h-4 w-4" />
                      <span className="capitalize">{lnk.platform}</span>
                    </a>
                  </li>
                ))}
                {author.emailPublic ? (
                  <li>
                    <a href={`mailto:${author.emailPublic}`} className="text-muted hover:text-accent">
                      {t('contact')}: {author.emailPublic}
                    </a>
                  </li>
                ) : null}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
