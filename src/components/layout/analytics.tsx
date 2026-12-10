'use client';
import Script from 'next/script';
import { useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';

const CONSENT_KEY = 'wt-consent';
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}
function readConsent(): 'unknown' | 'granted' | 'denied' {
  const v = window.localStorage.getItem(CONSENT_KEY);
  return v === 'granted' || v === 'denied' ? v : 'unknown';
}

/**
 * Google Analytics 4 loads only after the visitor opts in (Qatar's PDPPL and
 * the GDPR both require explicit consent for analytics cookies). First-party
 * readership counting (the view beacon) does not use cookies and runs
 * regardless. The choice is remembered in localStorage.
 */
export function Analytics({ measurementId }: { measurementId?: string }) {
  const locale = useLocale();
  const consent = useSyncExternalStore(subscribe, readConsent, () => 'unknown' as const);

  if (!measurementId) return null;

  const decide = (value: 'granted' | 'denied') => {
    window.localStorage.setItem(CONSENT_KEY, value);
    listeners.forEach((l) => l());
  };

  return (
    <>
      {consent === 'granted' ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('config','${measurementId}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {consent === 'unknown' ? (
        <div role="dialog" aria-live="polite" aria-label="Cookie preferences" className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink bg-paper p-4 font-sans text-sm shadow-none">
          <div className="container-site flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl">
              {locale === 'ar'
                ? 'نستخدم تحليلات اختيارية لفهم القراءة. لا تُحمَّل أي كوكيز تحليلية قبل موافقتك.'
                : 'We use optional analytics to understand readership. No analytics cookies are set until you agree.'}
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => decide('denied')} className="border border-ink px-3 py-1.5 hover:bg-paper-deep">
                {locale === 'ar' ? 'رفض' : 'Decline'}
              </button>
              <button type="button" onClick={() => decide('granted')} className="bg-ink px-3 py-1.5 text-paper hover:bg-accent">
                {locale === 'ar' ? 'موافقة' : 'Accept'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
