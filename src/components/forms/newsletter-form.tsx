'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export function NewsletterForm({ source, compact }: { source: string; compact?: boolean }) {
  const t = useTranslations('home');
  const locale = useLocale();
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [email, setEmail] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, locale, source, website: (e.currentTarget.elements.namedItem('website') as HTMLInputElement | null)?.value ?? '' }),
      });
      setState(res.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return <p className="font-sans text-sm text-success">{t('newsletterThanks')}</p>;
  }

  return (
    <form onSubmit={onSubmit} className={cn('flex flex-col gap-2', compact ? '' : 'sm:flex-row sm:items-stretch')}>
      {/* Honeypot: bots fill this, people never see it. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="sr-only" htmlFor={`newsletter-${source}`}>
        {t('emailPlaceholder')}
      </label>
      <div className={cn('flex', compact ? 'border-b border-ink' : 'flex-1 border border-ink')}>
        <input
          id={`newsletter-${source}`}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('emailPlaceholder')}
          className="min-w-0 flex-1 bg-transparent px-2 py-2 font-sans text-sm outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={state === 'sending'}
          className={cn('shrink-0 font-sans text-sm font-semibold', compact ? 'px-2 text-accent hover:text-accent-deep' : 'bg-ink px-4 text-paper hover:bg-accent')}
        >
          {t('newsletterCta')}
        </button>
      </div>
      {!compact ? <p className="font-sans text-meta text-muted sm:basis-full">{t('newsletterConsent')}</p> : null}
      {state === 'error' ? <p className="font-sans text-meta text-danger">{t('newsletterError')}</p> : null}
    </form>
  );
}
