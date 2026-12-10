import type { ArticleSummary, Locale } from '@/lib/content/types';
import { absoluteUrl, articlePath } from '@/lib/utils';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Builds the HTML body of an issue from an intro and a list of stories. Used by the admin "prepare issue" action. */
export function renderIssueBody(opts: { introHtml?: string | null; articles: ArticleSummary[]; locale: Locale; utm?: string }) {
  const utm = opts.utm ?? 'utm_source=newsletter&utm_medium=email';
  const items = opts.articles
    .map((a) => {
      const url = `${absoluteUrl(articlePath(a), a.locale)}?${utm}`;
      const kicker = a.kicker ?? a.category?.name ?? '';
      return `<div style="border-top:1px solid #d9d5ce;padding:16px 0">
  <p style="margin:0 0 4px;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8a1538">${esc(kicker)}${a.disclosure === 'owned' ? ` · ${opts.locale === 'ar' ? 'من المجموعة' : 'From the group'}` : ''}</p>
  <h2 style="margin:0 0 6px;font-size:22px;line-height:1.2;font-weight:600"><a href="${url}" style="color:#121212;text-decoration:none">${esc(a.title)}</a></h2>
  ${a.excerpt ? `<p style="margin:0;color:#3d3a35">${esc(a.excerpt)}</p>` : ''}
</div>`;
    })
    .join('\n');
  return `${opts.introHtml ?? ''}\n${items}`;
}
