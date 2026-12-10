-- =============================================================================
-- 0013  Storage buckets (Supabase Storage)
-- =============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('media', 'media', true, 26214400, array['image/jpeg','image/png','image/webp','image/avif','image/gif','image/svg+xml','video/mp4','application/pdf']),
  ('submissions', 'submissions', false, 10485760, array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do nothing;

create policy "media public read" on storage.objects for select
  using (bucket_id = 'media');
create policy "media staff upload" on storage.objects for insert
  with check (bucket_id = 'media' and public.has_role('contributor'));
create policy "media owner or editor update" on storage.objects for update
  using (bucket_id = 'media' and (owner = auth.uid() or public.has_role('editor')));
create policy "media editor delete" on storage.objects for delete
  using (bucket_id = 'media' and public.has_role('editor'));
create policy "submissions anon upload" on storage.objects for insert
  with check (bucket_id = 'submissions');
create policy "submissions staff read" on storage.objects for select
  using (bucket_id = 'submissions' and public.has_role('writer'));
