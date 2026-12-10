import { useTranslations } from 'next-intl';
import type { Review } from '@/lib/content/types';
import { Link } from '@/i18n/navigation';

export function ReviewQuote({ review }: { review: Review }) {
  const t = useTranslations('reviews');
  return (
    <blockquote className="py-5">
      <p className="font-serif text-lg italic leading-snug">“{review.body.length > 240 ? `${review.body.slice(0, 240)}…` : review.body}”</p>
      <footer className="mt-3 font-sans text-meta text-muted">
        <span className="font-semibold text-ink">{review.authorName}</span>
        {review.authorTitle ? <>, {review.authorTitle}</> : null}
        {review.authorOrganization ? <>, {review.authorOrganization}</> : null}
        {review.companySlug ? (
          <>
            {' '}
            ·{' '}
            <Link href={`/companies/${review.companySlug}`} className="hover:text-accent">
              {review.companyName}
            </Link>
          </>
        ) : null}
        {review.isVerified ? <span className="ms-2 border border-success px-1 text-[0.7rem] uppercase tracking-kicker text-success">{t('verified')}</span> : null}
      </footer>
    </blockquote>
  );
}
