'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link2, Check } from 'lucide-react';
import { SocialIcon } from '@/components/ui/social-icon';

export function ShareBar({ url, title }: { url: string; title: string }) {
  const t = useTranslations('site');
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { network: 'LinkedIn', platform: 'linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { network: 'X', platform: 'x', href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}` },
    { network: 'Facebook', platform: 'facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { network: 'WhatsApp', platform: 'whatsapp', href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
  ];
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }
  return (
    <div className="flex items-center gap-1 font-sans text-meta text-muted">
      <span className="me-2 uppercase tracking-kicker">{t('share')}</span>
      {links.map((l) => (
        <a
          key={l.platform}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('shareOn', { network: l.network })}
          className="rounded-full p-2 text-ink hover:bg-paper-deep hover:text-accent"
        >
          <SocialIcon platform={l.platform} className="h-4 w-4" />
        </a>
      ))}
      <button type="button" onClick={copy} aria-label={t('copyLink')} className="rounded-full p-2 text-ink hover:bg-paper-deep hover:text-accent">
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
      </button>
      {copied ? <span role="status">{t('linkCopied')}</span> : null}
    </div>
  );
}
