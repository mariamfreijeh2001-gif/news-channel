'use client';
import { useEffect, useState } from 'react';

export interface MediaItem {
  id: string;
  url: string;
  alt: string | null;
  caption: string | null;
  credit: string | null;
  width: number | null;
  height: number | null;
}

/** Modal picker over /api/admin/media (list + upload). Returns the chosen asset. */
export function MediaPicker({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (m: MediaItem) => void }) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    fetch(`/api/admin/media?q=${encodeURIComponent(q)}`)
      .then((r) => r.json())
      .then((d) => setItems(d.items ?? []))
      .catch(() => setItems([]));
  }, [open, q]);

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError('');
    const alt = window.prompt('Alt text (describe the image for readers who cannot see it)') ?? '';
    const credit = window.prompt('Credit / photographer and licence') ?? '';
    const fd = new FormData();
    fd.set('file', file);
    fd.set('alt', alt);
    fd.set('credit', credit);
    const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
    setBusy(false);
    if (!res.ok) {
      setError((await res.json().catch(() => ({}))).error ?? 'Upload failed');
      return;
    }
    const item = (await res.json()) as MediaItem;
    setItems((prev) => [item, ...prev]);
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-label="Media library">
      <div className="max-h-[85vh] w-full max-w-4xl overflow-auto border border-rule bg-paper p-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-rule pb-3">
          <h2 className="font-serif text-lg font-semibold">Media library</h2>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search alt text / caption" className="border border-rule bg-paper px-2 py-1 text-sm" />
          <label className="cursor-pointer border border-ink px-2 py-1 text-sm font-semibold">
            {busy ? 'Uploading…' : 'Upload'}
            <input type="file" accept="image/*,video/mp4,application/pdf" className="hidden" onChange={upload} disabled={busy} />
          </label>
          <button type="button" onClick={onClose} className="ms-auto text-sm text-muted hover:text-accent">
            Close
          </button>
        </div>
        {error ? <p className="mt-2 text-sm text-accent">{error}</p> : null}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {items.map((m) => (
            <button key={m.id} type="button" onClick={() => onPick(m)} className="border border-rule text-start hover:border-ink">
              {/\.(mp4|pdf)$/i.test(m.url) ? (
                <div className="flex aspect-[3/2] items-center justify-center bg-paper-deep text-xs text-muted">{m.url.split('.').pop()?.toUpperCase()}</div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.url} alt={m.alt ?? ''} className="aspect-[3/2] w-full object-cover" loading="lazy" />
              )}
              <p className="truncate px-2 py-1 text-xs">{m.alt || m.caption || m.url.split('/').pop()}</p>
            </button>
          ))}
          {!items.length ? <p className="col-span-full p-6 text-center text-sm text-muted">No media yet. Upload the first image.</p> : null}
        </div>
      </div>
    </div>
  );
}
