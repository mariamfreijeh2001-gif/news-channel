import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createSessionClient, hasSupabaseEnv } from '@/lib/supabase/server';

export type { Role } from './session-shared';
export { atLeast } from './session-shared';
import { atLeast, type Role } from './session-shared';
export interface StaffUser {
  id: string;
  email: string;
  displayName: string;
  role: Role;
  avatarUrl?: string | null;
}


/** Current signed-in CMS user with their profile, or null. Cached per request. */
export const getStaffUser = cache(async (): Promise<StaffUser | null> => {
  if (!hasSupabaseEnv()) return null;
  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from('profiles').select('id, email, display_name, role, is_active, avatar_url').eq('id', user.id).maybeSingle();
  if (!profile || !profile.is_active) return null;
  return { id: profile.id, email: profile.email, displayName: profile.display_name, role: profile.role as Role, avatarUrl: profile.avatar_url };
});

/** Guard for admin pages and server actions. Redirects to login or 403. */
export async function requireStaff(min: Role = 'contributor'): Promise<{ user: StaffUser; supabase: SupabaseClient }> {
  const user = await getStaffUser();
  if (!user) redirect('/admin/login');
  if (!atLeast(user.role, min)) redirect('/admin?forbidden=1');
  return { user, supabase: await createSessionClient() };
}

export async function logActivity(supabase: SupabaseClient, entry: { action: string; entityType: string; entityId?: string | null; summary?: string; diff?: unknown }) {
  await supabase.from('activity_logs').insert({ action: entry.action, entity_type: entry.entityType, entity_id: entry.entityId ?? null, summary: entry.summary ?? null, diff: entry.diff ?? null });
}
