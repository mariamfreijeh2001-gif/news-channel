import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function Pagination({ page, pageCount, basePath }: { page: number; pageCount: number; basePath: string }) {
  const t = useTranslations('site');
  if (pageCount <= 1) return null;
  const href = (p: number) => (p <= 1 ? basePath : `${basePath}?page=${p}`);
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-between border-t border-rule pt-4 font-sans text-sm">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className="hover:text-accent">
          ← {t('previous')}
        </Link>
      ) : (
        <span />
      )}
      <span className="text-muted">{t('page', { page, total: pageCount })}</span>
      {page < pageCount ? (
        <Link href={href(page + 1)} rel="next" className="hover:text-accent">
          {t('next')} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
