'use client';
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { saveArticle, transitionArticle, addCorrection, deleteArticle, restoreRevision, createTranslation, ARTICLE_KINDS, DISCLOSURES, type ArticleInput } from '@/lib/admin/article-actions';
import type { EditorOptions } from '@/lib/admin/editor-options';
import type { Role } from '@/lib/admin/session-shared';
import { RichTextEditor } from './rich-text-editor';
import { MediaPicker, type MediaItem } from './media-picker';
import { AiPanel } from './ai-panel';
import { Field, input, button, Badge, statusTone, fmt } from './ui';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;

type Props = {
  article: Row | null;
  defaults?: { locale: 'en' | 'ar'; kind: string; authorIds: string[] };
  options: EditorOptions;
  role: Role;
  canPublish: boolean;
  history: { events: Row[]; revisions: Row[]; corrections: Row[]; siblings: Row[] };
};

type Source = { title: string; url?: string; publisher?: string; date?: string };

export function ArticleEditor({ article, defaults, options, canPublish, history, role }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [dirty, setDirty] = useState(false);
  const [pickerFor, setPickerFor] = useState<null | 'cover' | 'inline'>(null);
  const inlineResolve = useRef<((m: { url: string; alt: string } | null) => void) | null>(null);
  const [duplicates, setDuplicates] = useState<{ id: string; title: string; status: string }[]>([]);

  const [form, setForm] = useState<ArticleInput>(() => ({
    id: article?.id ?? '',
    locale: article?.locale ?? defaults?.locale ?? 'en',
    translationGroupId: article?.translation_group_id ?? '',
    slug: article?.slug ?? '',
    kicker: article?.kicker ?? '',
    title: article?.title ?? '',
    subtitle: article?.subtitle ?? '',
    excerpt: article?.excerpt ?? '',
    bodyHtml: article?.body_html ?? '',
    bodyJson: article?.body_json ? JSON.stringify(article.body_json) : '',
    coverMediaId: article?.cover_media_id ?? '',
    coverCaption: article?.cover_caption ?? '',
    coverCredit: article?.cover_credit ?? '',
    categoryId: article?.category_id ?? '',
    kind: (article?.kind ?? defaults?.kind ?? 'news') as ArticleInput['kind'],
    disclosure: (article?.disclosure ?? 'none') as ArticleInput['disclosure'],
    disclosureNote: article?.disclosure_note ?? '',
    isFeatured: article?.is_featured ?? false,
    isEditorsPick: article?.is_editors_pick ?? false,
    isBreaking: article?.is_breaking ?? false,
    seoTitle: article?.seo_title ?? '',
    seoDescription: article?.seo_description ?? '',
    canonicalUrl: article?.canonical_url ?? '',
    noindex: article?.noindex ?? false,
    sources: JSON.stringify(article?.sources ?? [], null, 2),
    keyFacts: JSON.stringify(article?.key_facts ?? [], null, 2),
    reviewScore: article?.review_score == null ? '' : String(article.review_score),
    reviewVerdict: article?.review_verdict ?? '',
    reviewPros: ((article?.review_pros as string[] | undefined) ?? []).join('\n'),
    reviewCons: ((article?.review_cons as string[] | undefined) ?? []).join('\n'),
    isSample: article?.is_sample ?? false,
    authorIds: article ? [...(article.article_authors as Row[])].sort((a, b) => a.position - b.position).map((a) => a.author_id) : (defaults?.authorIds ?? []),
    tagIds: article ? (article.article_tags as Row[]).map((t) => t.tag_id) : [],
    companyIds: article ? (article.article_companies as Row[]).map((c) => c.company_id) : [],
    publishedAt: article?.published_at ? toLocalInput(article.published_at) : '',
  }));
  const [cover, setCover] = useState<{ url: string; alt: string } | null>(article?.media ? { url: article.media.url, alt: article.media.alt ?? '' } : null);
  const [scheduleAt, setScheduleAt] = useState('');
  const [note, setNote] = useState('');

  const set = useCallback(<K extends keyof ArticleInput>(key: K, value: ArticleInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
  }, []);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  // Duplicate detection on the title, debounced.
  useEffect(() => {
    if (form.title.length < 8) return;
    const t = setTimeout(() => {
      fetch(`/api/ai/duplicates?title=${encodeURIComponent(form.title)}&exclude=${form.id ?? ''}`)
        .then((r) => r.json())
        .then((d) => setDuplicates(d.items ?? []))
        .catch(() => {});
    }, 800);
    return () => clearTimeout(t);
  }, [form.title, form.id]);

  // Ctrl/Cmd+S saves.
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        save();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  const wordCount = useMemo(() => form.bodyHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, [form.bodyHtml]);
  const affiliatedChosen = form.companyIds.some((id) => options.companies.find((c) => c.id === id)?.is_affiliated);
  const warnings: string[] = [];
  if (affiliatedChosen && form.disclosure === 'none') warnings.push('A company owned by the publisher is tagged but the disclosure is “none”. Set it to “owned”.');
  if (!form.authorIds.length) warnings.push('No byline. Every article needs a real author.');
  let sourceCount = 0;
  try {
    sourceCount = (JSON.parse(form.sources || '[]') as Source[]).length;
  } catch {
    warnings.push('Sources JSON is invalid.');
  }
  if (sourceCount === 0 && form.kind !== 'opinion') warnings.push('No sources listed. Add at least one primary source before submitting.');
  if (form.kind === 'opinion' && form.disclosure === 'none' && affiliatedChosen) warnings.push('Opinion about an owned company must be disclosed.');
  if (!cover) warnings.push('No cover image. A cover is required for social previews and Google Discover.');
  if (form.kind === 'review' && !(form.reviewScore ?? '').trim()) warnings.push('A review needs a score out of 10.');
  if (form.kind === 'review' && !(form.reviewVerdict ?? '').trim()) warnings.push('A review needs a one-line verdict.');
  if (form.isSample) warnings.push('Marked as sample content: it is labelled on the page and cannot be published.');
  if (form.seoDescription && form.seoDescription.length > 160) warnings.push('Meta description over 160 characters.');

  function save(after?: (id: string) => void) {
    setError('');
    start(async () => {
      const res = await saveArticle(form);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setDirty(false);
      setNotice('Saved.');
      setTimeout(() => setNotice(''), 2500);
      if (!form.id) {
        router.replace(`/admin/articles/${res.id}`);
        return;
      }
      after?.(res.id);
      router.refresh();
    });
  }

  function transition(action: Parameters<typeof transitionArticle>[0]['action']) {
    if (!form.id) {
      setError('Save the draft first.');
      return;
    }
    const run = async () => {
      const res = await transitionArticle({ id: form.id!, action, note: note || undefined, scheduledFor: scheduleAt || undefined });
      if (!res.ok) setError(res.error);
      else {
        setNote('');
        router.refresh();
      }
    };
    if (dirty) save(() => run());
    else start(run);
  }

  const pickInline = () =>
    new Promise<{ url: string; alt: string } | null>((resolve) => {
      inlineResolve.current = resolve;
      setPickerFor('inline');
    });
  const onPick = (m: MediaItem) => {
    if (pickerFor === 'cover') {
      set('coverMediaId', m.id);
      setCover({ url: m.url, alt: m.alt ?? '' });
      if (!form.coverCredit && m.credit) set('coverCredit', m.credit);
      if (!form.coverCaption && m.caption) set('coverCaption', m.caption);
    } else inlineResolve.current?.({ url: m.url, alt: m.alt ?? '' });
    setPickerFor(null);
  };

  const status: string = article?.status ?? 'draft';
  const publicPath = article && article.status === 'published' ? `${form.locale === 'ar' ? '/ar' : ''}/${options.categories.find((c) => c.id === form.categoryId)?.slug ?? 'news'}/${form.slug}` : null;
  const dir = form.locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      <MediaPicker open={pickerFor !== null} onClose={() => { inlineResolve.current?.(null); setPickerFor(null); }} onPick={onPick} />

      {/* Main column */}
      <div className="space-y-4 xl:col-span-8">
        <div className="flex flex-wrap items-center gap-3 border-b-2 border-ink pb-3">
          <Badge tone={statusTone(status)}>{status.replace('_', ' ')}</Badge>
          <span className="text-meta text-muted">
            {form.locale.toUpperCase()} · {wordCount} words · ~{Math.max(1, Math.round(wordCount / 220))} min
          </span>
          {publicPath ? (
            <a href={publicPath} target="_blank" className="text-meta underline hover:text-accent">
              View live ↗
            </a>
          ) : form.id ? (
            <a href={`/admin/articles/${form.id}/preview`} target="_blank" className="text-meta underline hover:text-accent">
              Preview ↗
            </a>
          ) : null}
          <div className="ms-auto flex items-center gap-2">
            {notice ? <span className="text-sm text-success">{notice}</span> : null}
            {dirty ? <span className="text-sm text-muted">Unsaved changes</span> : null}
            <button type="button" onClick={() => save()} disabled={pending} className={button('primary')}>
              {pending ? 'Saving…' : 'Save'}
            </button>
          </div>
        </div>
        {error ? <p className="border border-accent p-3 text-sm text-accent">{error}</p> : null}
        {duplicates.length ? (
          <div className="border border-amber-700 p-3 text-sm">
            <strong>Similar titles already exist:</strong>{' '}
            {duplicates.map((d) => (
              <a key={d.id} href={`/admin/articles/${d.id}`} className="me-3 underline">
                {d.title} ({d.status})
              </a>
            ))}
          </div>
        ) : null}

        <Field label="Kicker" hint="Short section label shown above the headline, e.g. “Healthcare technology”.">
          <input className={input} value={form.kicker ?? ''} onChange={(e) => set('kicker', e.target.value)} dir={dir} />
        </Field>
        <Field label="Headline">
          <input className={`${input} font-serif text-2xl`} value={form.title} onChange={(e) => set('title', e.target.value)} dir={dir} required />
        </Field>
        <Field label="Subtitle (dek)">
          <textarea className={input} rows={2} value={form.subtitle ?? ''} onChange={(e) => set('subtitle', e.target.value)} dir={dir} />
        </Field>

        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="text-sm font-semibold">Cover image</span>
            <button type="button" onClick={() => setPickerFor('cover')} className="mt-1 block w-full border border-dashed border-rule hover:border-ink">
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover.url} alt={cover.alt} className="aspect-[3/2] w-full object-cover" />
              ) : (
                <span className="block py-10 text-center text-sm text-muted">Choose or upload</span>
              )}
            </button>
            {cover ? (
              <button type="button" className="mt-1 text-meta text-muted hover:text-accent" onClick={() => { set('coverMediaId', ''); setCover(null); }}>
                Remove cover
              </button>
            ) : null}
          </div>
          <div className="space-y-3 md:col-span-7">
            <Field label="Caption">
              <input className={input} value={form.coverCaption ?? ''} onChange={(e) => set('coverCaption', e.target.value)} dir={dir} />
            </Field>
            <Field label="Credit and licence" hint="Photographer or source and the licence, e.g. “Company handout” or “Jane Doe for Washington Today”.">
              <input className={input} value={form.coverCredit ?? ''} onChange={(e) => set('coverCredit', e.target.value)} />
            </Field>
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold">Body</span>
          <div className="mt-1">
            <RichTextEditor
              key={article?.id ?? 'new'}
              initialHtml={form.bodyHtml}
              dir={dir}
              onPickImage={pickInline}
              onChange={(html, json) => {
                setForm((f) => ({ ...f, bodyHtml: html, bodyJson: JSON.stringify(json) }));
                setDirty(true);
              }}
            />
          </div>
        </div>

        <Field label="Excerpt" hint="30–40 words for listings, feeds and social previews.">
          <textarea className={input} rows={2} value={form.excerpt ?? ''} onChange={(e) => set('excerpt', e.target.value)} dir={dir} />
        </Field>

        <details className="border border-rule p-3" open={sourceCount > 0}>
          <summary className="cursor-pointer text-sm font-semibold">Sources and key facts ({sourceCount} sources)</summary>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <Field label="Sources (JSON array)" hint='[{"title":"…","url":"https://…","publisher":"…","date":"2026-01-01"}]'>
              <textarea className={`${input} font-mono text-xs`} rows={10} value={form.sources ?? ''} onChange={(e) => set('sources', e.target.value)} />
            </Field>
            <Field label="Key facts (JSON array)" hint='[{"label":"…","value":"…","source":"…"}] — shown as a box near the top.'>
              <textarea className={`${input} font-mono text-xs`} rows={10} value={form.keyFacts ?? ''} onChange={(e) => set('keyFacts', e.target.value)} />
            </Field>
          </div>
        </details>

        {form.kind === 'review' ? (
          <details className="border border-rule p-3" open>
            <summary className="cursor-pointer text-sm font-semibold">Review score and verdict</summary>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              <Field label="Score (0–10, one decimal)" hint="The reviewer's own; never supplied by the company reviewed.">
                <input className={input} type="number" min={0} max={10} step={0.1} inputMode="decimal" value={form.reviewScore ?? ''} onChange={(e) => set('reviewScore', e.target.value)} />
              </Field>
              <Field label={`Verdict (${(form.reviewVerdict ?? '').length}/140)`} hint="One line shown beside the score.">
                <input className={input} maxLength={140} value={form.reviewVerdict ?? ''} onChange={(e) => set('reviewVerdict', e.target.value)} dir={dir} />
              </Field>
            </div>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <Field label="Pros (one per line)">
                <textarea className={input} rows={5} value={form.reviewPros ?? ''} onChange={(e) => set('reviewPros', e.target.value)} dir={dir} />
              </Field>
              <Field label="Cons (one per line)">
                <textarea className={input} rows={5} value={form.reviewCons ?? ''} onChange={(e) => set('reviewCons', e.target.value)} dir={dir} />
              </Field>
            </div>
          </details>
        ) : null}

        <AiPanel
          articleId={form.id || undefined}
          locale={form.locale}
          getText={() => `${form.title}\n\n${form.subtitle ?? ''}\n\n${form.bodyHtml.replace(/<[^>]+>/g, ' ')}`}
          getHtml={() => form.bodyHtml}
          onApply={(field, value) => {
            if (field === 'bodyHtml') {
              setForm((f) => ({ ...f, bodyHtml: value, bodyJson: '' }));
              setDirty(true);
              setNotice('Body replaced with the translation. Review every paragraph before saving.');
            } else set(field as keyof ArticleInput, value as never);
          }}
        />

        {history.corrections.length ? (
          <section className="border border-rule p-3 text-sm">
            <h3 className="font-semibold">Published corrections</h3>
            <ul className="mt-2 space-y-1">
              {history.corrections.map((c) => (
                <li key={c.id}>
                  <span className="text-muted">{fmt(c.corrected_at)}</span> — {c.note}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {canPublish && status === 'published' ? (
          <form action={addCorrection} className="border border-rule p-3 text-sm">
            <input type="hidden" name="id" value={form.id} />
            <h3 className="font-semibold">Add a public correction</h3>
            <p className="text-meta text-muted">Appears on the article with its date. Fix the text above as well.</p>
            <textarea name="note" required rows={2} className={input} placeholder="What was wrong and what is now correct" />
            <textarea name="note_ar" rows={2} className={input} placeholder="Arabic (optional)" dir="rtl" />
            <button className={`${button('secondary')} mt-2`}>Publish correction</button>
          </form>
        ) : null}
      </div>

      {/* Sidebar */}
      <aside className="space-y-4 xl:col-span-4">
        <section className="border border-rule p-3">
          <h3 className="text-sm font-semibold uppercase tracking-kicker">Workflow</h3>
          {warnings.length ? (
            <ul className="mt-2 space-y-1 text-sm text-amber-800">
              {warnings.map((w) => (
                <li key={w}>⚠ {w}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-success">Pre-publication checks pass.</p>
          )}
          <textarea className={`${input} mt-3`} rows={2} placeholder="Note to the desk (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="mt-3 flex flex-wrap gap-2">
            {['draft', 'changes_requested'].includes(status) ? (
              <button type="button" className={button('secondary')} onClick={() => transition('submit')} disabled={pending}>
                Submit for review
              </button>
            ) : null}
            {canPublish && status === 'in_review' ? (
              <>
                <button type="button" className={button('secondary')} onClick={() => transition('approve')} disabled={pending}>Approve</button>
                <button type="button" className={button('danger')} onClick={() => transition('request_changes')} disabled={pending}>Request changes</button>
              </>
            ) : null}
            {canPublish && ['draft', 'in_review', 'approved', 'changes_requested', 'scheduled'].includes(status) ? (
              <button type="button" className={button('primary')} onClick={() => transition('publish')} disabled={pending || warnings.some((w) => w.startsWith('A company') || w.startsWith('No byline'))}>
                Publish now
              </button>
            ) : null}
            {canPublish && status === 'published' ? (
              <button type="button" className={button('danger')} onClick={() => transition('unpublish')} disabled={pending}>Unpublish</button>
            ) : null}
            {canPublish && status === 'archived' ? (
              <button type="button" className={button('secondary')} onClick={() => transition('restore')} disabled={pending}>Restore to draft</button>
            ) : null}
          </div>
          {canPublish && status !== 'published' ? (
            <div className="mt-3 flex items-end gap-2">
              <Field label="Schedule (Doha time)" className="flex-1">
                <input type="datetime-local" className={input} value={scheduleAt} onChange={(e) => setScheduleAt(e.target.value)} />
              </Field>
              <button type="button" className={button('secondary')} onClick={() => transition('schedule')} disabled={pending || !scheduleAt}>
                Schedule
              </button>
            </div>
          ) : null}
          {canPublish && status === 'published' ? (
            <Field label="Published at" className="mt-3" hint="Change only to correct a wrong date.">
              <input type="datetime-local" className={input} value={form.publishedAt ?? ''} onChange={(e) => set('publishedAt', e.target.value)} />
            </Field>
          ) : null}
        </section>

        <section className="space-y-3 border border-rule p-3">
          <h3 className="text-sm font-semibold uppercase tracking-kicker">Classification</h3>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Language">
              <select className={input} value={form.locale} onChange={(e) => set('locale', e.target.value as 'en' | 'ar')} disabled={Boolean(article)}>
                <option value="en">English</option>
                <option value="ar">Arabic</option>
              </select>
            </Field>
            <Field label="Kind">
              <select className={input} value={form.kind} onChange={(e) => set('kind', e.target.value as ArticleInput['kind'])}>
                {ARTICLE_KINDS.map((k) => (
                  <option key={k} value={k}>{k.replace('_', ' ')}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Section">
            <select className={input} value={form.categoryId ?? ''} onChange={(e) => set('categoryId', e.target.value)}>
              <option value="">— choose —</option>
              {options.categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Byline(s)" hint="Hold Ctrl/Cmd to select several. Order = order selected.">
            <MultiSelect values={form.authorIds} options={options.authors.map((a) => ({ id: a.id, label: a.name }))} onChange={(v) => set('authorIds', v)} />
          </Field>
          <Field label="Topics">
            <MultiSelect values={form.tagIds} options={options.tags.map((t) => ({ id: t.id, label: t.name }))} onChange={(v) => set('tagIds', v)} />
          </Field>
          <Field label="Companies in this story">
            <MultiSelect values={form.companyIds} options={options.companies.map((c) => ({ id: c.id, label: `${c.name}${c.is_affiliated ? ' (owned)' : ''}` }))} onChange={(v) => set('companyIds', v)} />
          </Field>
          <Field label="Disclosure">
            <select className={input} value={form.disclosure} onChange={(e) => set('disclosure', e.target.value as ArticleInput['disclosure'])}>
              {DISCLOSURES.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </Field>
          <Field label="Disclosure note" hint="Shown to readers in the disclosure box.">
            <input className={input} value={form.disclosureNote ?? ''} onChange={(e) => set('disclosureNote', e.target.value)} />
          </Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(form.isSample)} onChange={(e) => set('isSample', e.target.checked)} /> Sample content (demonstration only; labelled on the page, never publishable)</label>
          {canPublish ? (
            <div className="space-y-1 text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(form.isFeatured)} onChange={(e) => set('isFeatured', e.target.checked)} /> Featured (homepage lead candidate)</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(form.isEditorsPick)} onChange={(e) => set('isEditorsPick', e.target.checked)} /> Editor’s pick</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(form.isBreaking)} onChange={(e) => set('isBreaking', e.target.checked)} /> Breaking</label>
            </div>
          ) : null}
        </section>

        <section className="space-y-3 border border-rule p-3">
          <h3 className="text-sm font-semibold uppercase tracking-kicker">SEO</h3>
          <Field label="URL slug" hint={form.slug ? `/${options.categories.find((c) => c.id === form.categoryId)?.slug ?? 'section'}/${form.slug}` : 'Generated from the headline if empty.'}>
            <input className={input} value={form.slug ?? ''} onChange={(e) => set('slug', e.target.value)} disabled={status === 'published' && role !== 'admin'} />
          </Field>
          <Field label={`SEO title (${(form.seoTitle ?? '').length}/60)`}>
            <input className={input} maxLength={70} value={form.seoTitle ?? ''} onChange={(e) => set('seoTitle', e.target.value)} />
          </Field>
          <Field label={`Meta description (${(form.seoDescription ?? '').length}/155)`}>
            <textarea className={input} rows={3} maxLength={170} value={form.seoDescription ?? ''} onChange={(e) => set('seoDescription', e.target.value)} />
          </Field>
          <Field label="Canonical URL" hint="Only if this was first published elsewhere.">
            <input className={input} value={form.canonicalUrl ?? ''} onChange={(e) => set('canonicalUrl', e.target.value)} />
          </Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(form.noindex)} onChange={(e) => set('noindex', e.target.checked)} /> Hide from search engines</label>
        </section>

        {article ? (
          <section className="border border-rule p-3 text-sm">
            <h3 className="text-sm font-semibold uppercase tracking-kicker">Translations</h3>
            {history.siblings.length ? (
              <ul className="mt-2">
                {history.siblings.map((s) => (
                  <li key={s.id}>
                    <a href={`/admin/articles/${s.id}`} className="underline hover:text-accent">{s.locale.toUpperCase()}: {s.title}</a> <Badge tone={statusTone(s.status)}>{s.status}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <form action={createTranslation} className="mt-2">
                <input type="hidden" name="id" value={article.id} />
                <button className={button('secondary')}>Create {form.locale === 'en' ? 'Arabic' : 'English'} version</button>
              </form>
            )}
          </section>
        ) : null}

        {article ? (
          <details className="border border-rule p-3 text-sm">
            <summary className="cursor-pointer font-semibold uppercase tracking-kicker">History ({history.revisions.length} revisions)</summary>
            <ul className="mt-2 max-h-64 space-y-1 overflow-auto">
              {history.events.map((e) => (
                <li key={e.id} className="text-muted">
                  {fmt(e.created_at)} · <span className="text-ink">{e.event.replace('_', ' ')}</span> {e.profiles?.display_name ? `by ${e.profiles.display_name}` : ''}
                  {e.note ? <div className="ps-3 text-ink-soft">“{e.note}”</div> : null}
                </li>
              ))}
            </ul>
            {canPublish && history.revisions.length > 1 ? (
              <ul className="mt-3 space-y-1 border-t border-rule pt-2">
                {history.revisions.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-2">
                    <span className="text-muted">v{r.version} · {fmt(r.created_at)} {r.profiles?.display_name ? `· ${r.profiles.display_name}` : ''}</span>
                    <form action={restoreRevision}>
                      <input type="hidden" name="id" value={article.id} />
                      <input type="hidden" name="revision_id" value={r.id} />
                      <button className="text-meta underline hover:text-accent">Restore</button>
                    </form>
                  </li>
                ))}
              </ul>
            ) : null}
          </details>
        ) : null}

        {article && role === 'admin' && status !== 'published' ? (
          <form action={deleteArticle} onSubmit={(e) => { if (!confirm('Delete this article permanently?')) e.preventDefault(); }}>
            <input type="hidden" name="id" value={article.id} />
            <button className={button('danger')}>Delete article</button>
          </form>
        ) : null}
      </aside>
    </div>
  );
}

function MultiSelect({ values, options, onChange }: { values: string[]; options: { id: string; label: string }[]; onChange: (v: string[]) => void }) {
  return (
    <div className="mt-1 max-h-36 overflow-auto border border-rule p-1 text-sm">
      {options.map((o) => {
        const on = values.includes(o.id);
        return (
          <label key={o.id} className={`flex cursor-pointer items-center gap-2 px-1 py-0.5 ${on ? 'bg-paper-deep' : ''}`}>
            <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked ? [...values, o.id] : values.filter((v) => v !== o.id))} />
            {o.label}
          </label>
        );
      })}
      {!options.length ? <p className="p-1 text-muted">None yet.</p> : null}
    </div>
  );
}

function toLocalInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
