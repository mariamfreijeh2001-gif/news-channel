import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from '@/i18n/routing';
import { refreshSession } from '@/lib/supabase/proxy';

const intl = createMiddleware(routing);

/**
 * Request pipeline (Next.js 16 proxy):
 *  1. /admin: refresh the Supabase session cookie, no locale handling.
 *  2. /api: pass through.
 *  3. Everything else: next-intl locale prefixing (`/ar`).
 * Legacy URLs are resolved by the locale catch-all route against the
 * redirects table, so this file performs no database I/O on the hot path.
 */
export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/admin')) return refreshSession(request);
  if (pathname.startsWith('/api')) return NextResponse.next();
  return intl(request);
}

export const config = {
  matcher: ['/((?!_next|_vercel|.*\\..*).*)'],
};
