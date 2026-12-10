'use client';
import { useState } from 'react';
import { button, input } from './ui';

const TASKS: { id: string; label: string; apply?: 'seoDescription' | 'excerpt' | 'bodyHtml' | 'title' }[] = [
  { id: 'headlines', label: 'Headline ideas' },
  { id: 'summary', label: 'Excerpt + key facts' },
  { id: 'seo', label: 'SEO suggestions' },
  { id: 'proofread', label: 'Proofread' },
  { id: 'fact_check_questions', label: 'Fact-check list' },
  { id: 'translate', label: 'Translate (full body)', apply: 'bodyHtml' },
  { id: 'newsletter_blurb', label: 'Newsletter blurb' },
  { id: 'social_posts', label: 'Social posts' },
  { id: 'outline', label: 'Outline from notes' },
  { id: 'research_brief', label: 'Research brief' },
];

/**
 * The AI panel only produces text for a person to read and copy. The one
 * "apply" action (translation into the body) replaces the editor content and
 * marks the draft dirty, so nothing reaches readers without a save and the
 * normal review workflow.
 */
export function AiPanel({ articleId, locale, getText, getHtml, onApply }: { articleId?: string; locale: 'en' | 'ar'; getText: () => string; getHtml: () => string; onApply: (field: string, value: string) => void }) {
  const [task, setTask] = useState('headlines');
  const [extra, setExtra] = useState('');
  const [output, setOutput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function run() {
    setBusy(true);
    setError('');
    setOutput('');
    const useHtml = task === 'translate';
    const text = ['outline', 'research_brief', 'caption'].includes(task) ? extra || getText() : `${useHtml ? getHtml() : getText()}${extra ? `\n\nEditor notes: ${extra}` : ''}`;
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ task, text, articleId, sourceLocale: locale, targetLocale: locale === 'en' ? 'ar' : 'en' }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? 'Request failed');
      else setOutput(data.text);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const current = TASKS.find((t) => t.id === task);
  return (
    <details className="border border-rule p-3">
      <summary className="cursor-pointer text-sm font-semibold">AI assistant <span className="font-normal text-muted">(suggestions only; a person decides)</span></summary>
      <div className="mt-3 flex flex-wrap gap-2">
        <select className="border border-rule bg-paper px-2 py-1 text-sm" value={task} onChange={(e) => setTask(e.target.value)}>
          {TASKS.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
        <button type="button" onClick={run} disabled={busy} className={button('secondary')}>
          {busy ? 'Thinking…' : 'Run'}
        </button>
      </div>
      <textarea className={`${input} mt-2`} rows={2} placeholder="Optional notes, a topic for an outline/brief, or an image description for captions" value={extra} onChange={(e) => setExtra(e.target.value)} />
      {error ? <p className="mt-2 text-sm text-accent">{error}</p> : null}
      {output ? (
        <div className="mt-3">
          <pre className="max-h-96 overflow-auto whitespace-pre-wrap border border-rule bg-surface p-3 font-sans text-sm" dir="auto">{output}</pre>
          <div className="mt-2 flex gap-2">
            <button type="button" className={button('ghost')} onClick={() => navigator.clipboard.writeText(output)}>Copy</button>
            {current?.apply ? (
              <button type="button" className={button('secondary')} onClick={() => { if (confirm('Replace the body with this translation? You can still edit before saving.')) onApply(current.apply!, output); }}>
                Insert as body
              </button>
            ) : null}
          </div>
          <p className="mt-1 text-meta text-muted">AI output. Check every fact against a source before it goes anywhere near publication.</p>
        </div>
      ) : null}
    </details>
  );
}
