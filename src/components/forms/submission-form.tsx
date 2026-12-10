'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

type Field = { name: string; label: string; type?: 'text' | 'email' | 'textarea' | 'select' | 'number'; required?: boolean; options?: { value: string; label: string }[]; defaultValue?: string; rows?: number };

/**
 * One form for reviews, letters, pitches, corrections and contact. Posts JSON
 * to /api/submissions. Honeypot field `website` must stay empty; a hidden
 * `startedAt` timestamp lets the server reject sub-two-second submissions.
 */
export function SubmissionForm({ endpoint = '/api/submissions', fixed, fields, consentLabel, successText }: { endpoint?: string; fixed: Record<string, string>; fields: Field[]; consentLabel?: string; successText?: string }) {
  const t = useTranslations('forms');
  const locale = useLocale();
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...fixed, ...data, locale, startedAt }),
      });
      setState(res.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  if (state === 'done') return <p className="border border-success p-4 font-sans text-sm text-success">{successText ?? t('thanks')}</p>;

  const input = 'mt-1 w-full border border-rule bg-paper px-3 py-2 font-sans text-sm focus:border-ink focus:outline-none';
  return (
    <form onSubmit={onSubmit} className="space-y-4 font-sans">
      {fields.map((f) => (
        <label key={f.name} className="block text-sm">
          <span className="font-semibold">
            {f.label}
            {f.required ? <span className="text-accent"> *</span> : null}
          </span>
          {f.type === 'textarea' ? (
            <textarea name={f.name} required={f.required} rows={f.rows ?? 6} className={input} defaultValue={f.defaultValue} />
          ) : f.type === 'select' ? (
            <select name={f.name} required={f.required} className={input} defaultValue={f.defaultValue}>
              {f.options?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? 'text'} required={f.required} className={input} defaultValue={f.defaultValue} min={f.type === 'number' ? 1 : undefined} max={f.type === 'number' ? 5 : undefined} />
          )}
        </label>
      ))}
      {consentLabel ? (
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="consent" required className="mt-1" />
          <span>{consentLabel}</span>
        </label>
      ) : null}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state === 'error' ? <p className="text-sm text-accent">{t('error')}</p> : null}
      <button type="submit" disabled={state === 'sending'} className="bg-ink px-5 py-2 text-sm font-semibold text-paper hover:bg-accent disabled:opacity-60">
        {state === 'sending' ? t('sending') : t('submit')}
      </button>
    </form>
  );
}
