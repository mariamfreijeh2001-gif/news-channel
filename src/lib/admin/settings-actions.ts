'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireStaff, logActivity } from '@/lib/admin/session';

const SETTING_KEYS = ['name', 'nameAr', 'tagline', 'taglineAr', 'description', 'descriptionAr', 'edition', 'ownerName', 'ownerNameAr', 'contactEmail', 'editorialEmail', 'partnershipsEmail', 'address', 'phone', 'logoUrl', 'defaultOgImage', 'ownedDisclosure', 'ownedDisclosureAr', 'gaMeasurementId', 'newsletterName', 'newsletterNameAr', 'newsletterCadence', 'foundedYear'] as const;

export async function saveSettings(formData: FormData) {
  const { user, supabase } = await requireStaff('admin');
  const rows = SETTING_KEYS.filter((k) => formData.has(k)).map((k) => {
    const raw = String(formData.get(k) ?? '').trim();
    const value = k === 'foundedYear' ? Number(raw) || 2026 : raw;
    return { key: `site.${k}`, value, updated_by: user.id };
  });
  const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' });
  if (error) redirect(`/admin/settings?error=${encodeURIComponent(error.message)}`);
  await logActivity(supabase, { action: 'update', entityType: 'site_settings', summary: `${rows.length} keys` });
  revalidatePath('/', 'layout');
  redirect('/admin/settings?saved=1');
}

export async function saveMenu(formData: FormData) {
  const { user, supabase } = await requireStaff('admin');
  const location = String(formData.get('location') ?? '');
  let items: unknown;
  try {
    items = JSON.parse(String(formData.get('items') ?? '[]'));
    if (!Array.isArray(items)) throw new Error('not an array');
  } catch {
    redirect('/admin/settings?error=Menu+JSON+is+invalid');
  }
  const { error } = await supabase.from('menus').upsert({ location, items, updated_by: user.id }, { onConflict: 'location' });
  if (error) redirect(`/admin/settings?error=${encodeURIComponent(error.message)}`);
  await logActivity(supabase, { action: 'update', entityType: 'menus', entityId: location });
  revalidatePath('/', 'layout');
  redirect('/admin/settings?saved=1#menus');
}
