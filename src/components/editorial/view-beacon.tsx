'use client';
import { useEffect } from 'react';

/**
 * Records one page view for readership statistics. Sends no cookies and no
 * identifiers; the server derives a daily-rotating visitor hash from the
 * request itself. Skipped when the visitor has Do Not Track / GPC enabled.
 */
export function ViewBeacon({ articleId, path, locale }: { articleId?: string; path: string; locale: string }) {
  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return;
    const body = JSON.stringify({ articleId, path, locale, referrer: document.referrer || null });
    const timer = setTimeout(() => {
      if (navigator.sendBeacon) navigator.sendBeacon('/api/views', new Blob([body], { type: 'application/json' }));
      else fetch('/api/views', { method: 'POST', body, headers: { 'content-type': 'application/json' }, keepalive: true }).catch(() => {});
    }, 1500);
    return () => clearTimeout(timer);
  }, [articleId, path, locale]);
  return null;
}
