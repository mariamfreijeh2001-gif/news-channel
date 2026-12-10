import { redirect } from 'next/navigation';
import { getStaffUser } from '@/lib/admin/session';
import { LoginForm } from '@/components/admin/login-form';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  if (await getStaffUser()) redirect('/admin');
  return (
    <div className="mx-auto max-w-sm px-6 py-24">
      <p className="text-kicker font-semibold uppercase tracking-kicker text-accent">Newsroom</p>
      <h1 className="mt-2 font-serif text-headline font-medium">Sign in</h1>
      <p className="mt-2 text-sm text-ink-soft">Staff accounts only. Ask an administrator for access.</p>
      {error ? <p className="mt-4 border border-accent p-3 text-sm text-accent">{error === 'inactive' ? 'This account is not active.' : 'Sign-in failed. Check your details and try again.'}</p> : null}
      <LoginForm next={next ?? '/admin'} />
    </div>
  );
}
