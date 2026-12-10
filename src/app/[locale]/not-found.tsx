import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');
  return (
    <div className="py-24 text-center">
      <p className="font-sans text-kicker uppercase tracking-kicker text-accent">404</p>
      <h1 className="mt-3 font-serif text-headline font-medium">{t('title')}</h1>
      <p className="mt-3 font-serif text-dek text-ink-soft">{t('body')}</p>
      <Link href="/" className="mt-6 inline-block border-b border-ink font-sans text-sm font-semibold hover:text-accent">
        {t('home')}
      </Link>
    </div>
  );
}
