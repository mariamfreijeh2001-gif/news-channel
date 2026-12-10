'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function MediaUpload() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setBusy(true);
    setError('');
    for (const file of files) {
      const alt = window.prompt(`Alt text for ${file.name}`) ?? '';
      const credit = window.prompt(`Credit and licence for ${file.name}`) ?? '';
      const fd = new FormData();
      fd.set('file', file);
      fd.set('alt', alt);
      fd.set('credit', credit);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      if (!res.ok) setError((await res.json().catch(() => ({}))).error ?? 'Upload failed');
    }
    setBusy(false);
    router.refresh();
  }
  return (
    <div className="text-end">
      <label className="cursor-pointer bg-ink px-3 py-1.5 text-sm font-semibold text-paper hover:bg-accent">
        {busy ? 'Uploading…' : 'Upload files'}
        <input type="file" multiple accept="image/*,video/mp4,application/pdf" className="hidden" onChange={onChange} disabled={busy} />
      </label>
      {error ? <p className="mt-1 text-xs text-accent">{error}</p> : null}
    </div>
  );
}
