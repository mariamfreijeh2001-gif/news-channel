import { notFound, permanentRedirect, redirect } from 'next/navigation';
import { getRepository } from '@/lib/content/repository';

/**
 * Catch-all: anything no other route matched. Consults the redirects table
 * (legacy URLs from washingtontoday.net's earlier incarnation, renamed slugs)
 * and otherwise renders the localised 404.
 */
export default async function CatchAll({ params }: { params: Promise<{ locale: string; rest: string[] }> }) {
  const { locale, rest } = await params;
  const path = `/${rest.join('/')}`;
  const hit = await (await getRepository()).getRedirect(path);
  if (hit) {
    const to = locale === 'ar' && !hit.to.startsWith('/ar') && !hit.to.startsWith('http') ? `/ar${hit.to}` : hit.to;
    if (hit.status === 301 || hit.status === 308) permanentRedirect(to);
    redirect(to);
  }
  notFound();
}
