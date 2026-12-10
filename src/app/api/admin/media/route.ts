import { NextResponse, type NextRequest } from 'next/server';
import { getStaffUser } from '@/lib/admin/session';
import { createSessionClient } from '@/lib/supabase/server';
import { slugify } from '@/lib/utils';

const MAX_BYTES = 25 * 1024 * 1024;
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml', 'video/mp4', 'application/pdf'];

export async function GET(request: NextRequest) {
  if (!(await getStaffUser())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const q = request.nextUrl.searchParams.get('q')?.trim() ?? '';
  const supabase = await createSessionClient();
  let query = supabase.from('media').select('id, url, alt, caption, credit, width, height').order('created_at', { ascending: false }).limit(60);
  if (q) query = query.or(`alt.ilike.%${q}%,caption.ilike.%${q}%,path.ilike.%${q}%`);
  const { data } = await query;
  return NextResponse.json({ items: data ?? [] });
}

/** Uploads to the public `media` bucket and records the asset with its alt text and credit. */
export async function POST(request: NextRequest) {
  const user = await getStaffUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const form = await request.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'file required' }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: 'File larger than 25 MB' }, { status: 413 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: `Unsupported type ${file.type}` }, { status: 415 });
  const alt = String(form.get('alt') ?? '').slice(0, 300);
  const credit = String(form.get('credit') ?? '').slice(0, 200);
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'bin';
  const base = slugify(file.name.replace(/\.[^.]+$/, '')).slice(0, 60) || 'upload';
  const now = new Date();
  const path = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, '0')}/${base}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const supabase = await createSessionClient();
  const bytes = Buffer.from(await file.arrayBuffer());
  const { error: upErr } = await supabase.storage.from('media').upload(path, bytes, { contentType: file.type, cacheControl: '31536000', upsert: false });
  if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 });
  const { data: pub } = supabase.storage.from('media').getPublicUrl(path);
  const { data, error } = await supabase
    .from('media')
    .insert({ kind: file.type.startsWith('video') ? 'video' : file.type === 'application/pdf' ? 'document' : 'image', bucket: 'media', path, url: pub.publicUrl, mime_type: file.type, size_bytes: file.size, alt: alt || null, credit: credit || null, uploaded_by: user.id })
    .select('id, url, alt, caption, credit, width, height')
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
