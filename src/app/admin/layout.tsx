import type { Metadata } from 'next';
import { hasSupabaseEnv } from '@/lib/supabase/server';
import { getStaffUser } from '@/lib/admin/session';
import { AdminShell } from '@/components/admin/shell';
import { SetupRequired } from '@/components/admin/setup-required';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/newsreader';
import '@/styles/globals.css';

export const metadata: Metadata = { title: { default: 'Newsroom', template: '%s · Newsroom' }, robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const configured = hasSupabaseEnv();
  const user = configured ? await getStaffUser() : null;
  return (
    <html lang="en" dir="ltr">
      <body className="bg-paper font-sans text-ink">
        {!configured ? <SetupRequired /> : user ? <AdminShell user={user}>{children}</AdminShell> : <main className="min-h-screen">{children}</main>}
      </body>
    </html>
  );
}
