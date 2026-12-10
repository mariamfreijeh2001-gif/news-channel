'use server';
import { requireStaff, logActivity } from '@/lib/admin/session';

/** Exports confirmed subscribers as CSV (for a migration or an emergency send). Logged. */
export async function exportSubscribers(): Promise<void> {
  const { supabase } = await requireStaff('admin');
  await logActivity(supabase, { action: 'export', entityType: 'newsletter_subscribers', summary: 'CSV export requested' });
  const { redirect } = await import('next/navigation');
  redirect('/api/admin/subscribers.csv');
}
