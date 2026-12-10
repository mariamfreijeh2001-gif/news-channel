import Link from 'next/link';
import type { StaffUser } from '@/lib/admin/session';
import { atLeast } from '@/lib/admin/session';
import { AdminNav } from './nav';

export function AdminShell({ user, children }: { user: StaffUser; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 border-e border-rule bg-surface md:block">
        <div className="border-b border-rule px-4 py-4">
          <Link href="/admin" className="font-serif text-xl font-semibold">
            Newsroom
          </Link>
          <p className="mt-1 truncate text-meta text-muted">
            {user.displayName} · {user.role}
          </p>
        </div>
        <AdminNav role={user.role} />
        <div className="border-t border-rule px-4 py-3 text-meta">
          <Link href="/" className="hover:text-accent" target="_blank">
            View site ↗
          </Link>
          <form action="/admin/auth/signout" method="post" className="mt-2">
            <button type="submit" className="hover:text-accent">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="border-b border-rule bg-paper px-4 py-2 text-meta md:hidden">
          <details>
            <summary className="cursor-pointer font-semibold">Menu</summary>
            <AdminNav role={user.role} />
          </details>
        </div>
        <main className="px-5 py-6 md:px-8">{children}</main>
        {!atLeast(user.role, 'writer') ? <p className="px-8 pb-6 text-meta text-muted">Contributors can draft and submit; an editor publishes.</p> : null}
      </div>
    </div>
  );
}
