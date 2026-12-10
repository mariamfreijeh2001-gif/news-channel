import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export function hasSupabaseEnv(): boolean {
  return Boolean(url && publishableKey);
}

/**
 * Request-scoped client that carries the visitor's session cookie. Use it in
 * Server Components, Server Actions and Route Handlers that act on behalf of
 * a signed-in CMS user. RLS applies.
 */
export async function createSessionClient(): Promise<SupabaseClient> {
  if (!url || !publishableKey) throw new Error('Supabase environment variables are not configured');
  const cookieStore = await cookies();
  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component: the proxy refreshes sessions instead.
        }
      },
    },
  });
}

/**
 * Anonymous client for public reads (no cookies, cacheable). RLS applies.
 */
export function createAnonClient(): SupabaseClient {
  if (!url || !publishableKey) throw new Error('Supabase environment variables are not configured');
  return createClient(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Service-role client. Bypasses RLS. Only for trusted server code paths:
 * cron jobs, newsletter confirmation, view recording, webhook handlers.
 * Never import this from a component.
 */
export function createServiceClient(): SupabaseClient {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not configured');
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
