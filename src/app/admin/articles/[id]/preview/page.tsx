import { notFound } from 'next/navigation';
import { requireStaff } from '@/lib/admin/session';
import { DisclosureBox } from '@/components/editorial/disclosure-box';
import { KeyFacts } from '@/components/editorial/key-facts';
import { SourcesList } from '@/components/editorial/sources-list';
import { fmt } from '@/components/admin/ui';
import { NextIntlClientProvider } from 'next-intl';
import en from '@/messages/en.json';
import ar from '@/messages/ar.json';

/** Reader-facing preview of any status, visible to staff only. */
export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const { data: a } = await supabase.from('articles').select('*, media:cover_media_id(url, alt), categories(name), article_authors(authors(name))').eq('id', id).maybeSingle();
  if (!a) notFound();
  const rtl = a.locale === 'ar';
  return (
    <NextIntlClientProvider locale={a.locale} messages={rtl ? ar : en}>
    <div dir={rtl ? 'rtl' : 'ltr'} lang={a.locale} className="mx-auto max-w-3xl py-6">
      <p className="mb-4 border border-amber-700 p-2 text-center text-sm">Preview · {a.status} · last saved {fmt(a.updated_at)}</p>
      <p className="font-sans text-kicker font-semibold uppercase tracking-kicker text-accent">{a.kicker ?? (a.categories as unknown as { name: string } | null)?.name}</p>
      <h1 className="mt-3 font-serif text-headline font-medium leading-tight">{a.title}</h1>
      {a.subtitle ? <p className="mt-3 font-serif text-dek text-ink-soft">{a.subtitle}</p> : null}
      <p className="mt-3 font-sans text-meta text-muted">{(a.article_authors as unknown as { authors: { name: string } | null }[]).map((x) => x.authors?.name).filter(Boolean).join(', ') || 'No byline'}</p>
      {a.media?.url ? (
        <figure className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.media.url} alt={a.media.alt ?? ''} className="w-full" />
          <figcaption className="mt-1 font-sans text-meta text-muted">{a.cover_caption} {a.cover_credit ? `· ${a.cover_credit}` : ''}</figcaption>
        </figure>
      ) : null}
      <DisclosureBox disclosure={a.disclosure} note={a.disclosure_note} siteName="Washington Today" />
      <KeyFacts facts={(a.key_facts ?? []) as never} />
      <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: a.body_html ?? '' }} />
      <SourcesList sources={(a.sources ?? []) as never} />
    </div>
    </NextIntlClientProvider>
  );
}
