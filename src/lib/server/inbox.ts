import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createServiceClient, hasSupabaseEnv } from '@/lib/supabase/server';

/**
 * Where public form submissions go. With Supabase configured they are inserted
 * through the service client (RLS keeps them staff-only). Without it (seed
 * mode, local demos) they are appended to .data/inbox.jsonl so nothing a
 * visitor sends is silently lost.
 */
export async function storeInbox(table: 'submissions' | 'reviews' | 'newsletter_subscribers', row: Record<string, unknown>): Promise<{ ok: boolean; id?: string; error?: string }> {
  if (hasSupabaseEnv()) {
    const supabase = createServiceClient();
    const { data, error } = await supabase.from(table).insert(row).select('id').single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, id: data.id as string };
  }
  const dir = path.join(process.cwd(), '.data');
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, 'inbox.jsonl'), JSON.stringify({ table, receivedAt: new Date().toISOString(), ...row }) + '\n', 'utf8');
  return { ok: true };
}
