import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Disclosure } from '@/lib/content/types';

export function DisclosureBox({ disclosure, note, siteName }: { disclosure: Disclosure; note?: string | null; siteName: string }) {
  const t = useTranslations('article');
  if (disclosure === 'none') return null;
  const text =
    disclosure === 'owned'
      ? t('disclosureOwned', { site: siteName })
      : disclosure === 'sponsored'
        ? t('disclosureSponsored')
        : disclosure === 'affiliate'
          ? t('disclosureAffiliate')
          : t('disclosurePartner');
  return (
    <aside className="my-6 border-s-4 border-accent bg-accent-soft/60 px-4 py-3 font-sans text-sm" aria-label={t('disclosureTitle')}>
      <strong className="me-2 uppercase tracking-kicker text-accent">{t('disclosureTitle')}</strong>
      <span>{text}</span> {note ? <span>{note}</span> : null}{' '}
      <Link href="/about/ownership" className="underline hover:text-accent">
        →
      </Link>
    </aside>
  );
}
