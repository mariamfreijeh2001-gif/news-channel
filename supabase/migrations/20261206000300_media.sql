-- =============================================================================
-- 0003  Media library
-- =============================================================================
create table public.media (
  id           uuid primary key default gen_random_uuid(),
  kind         public.media_kind not null default 'image',
  bucket       text not null default 'media',
  path         text not null,                 -- object path inside the bucket
  url          text not null,                 -- public URL (or external URL)
  mime_type    text,
  width        integer,
  height       integer,
  size_bytes   bigint,
  alt          text,
  alt_ar       text,
  caption      text,
  caption_ar   text,
  credit       text,                          -- photographer / source
  credit_url   text,
  license      text,                          -- e.g. "Company asset", "Unsplash License", "CC BY 4.0"
  source_url   text,
  dominant_color text,
  tags         text[] not null default '{}',
  uploaded_by  uuid references public.profiles (id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (bucket, path)
);
create trigger media_updated_at before update on public.media
  for each row execute function public.set_updated_at();
create index media_created_idx on public.media (created_at desc);
create index media_tags_idx on public.media using gin (tags);

alter table public.authors
  add constraint authors_avatar_fk foreign key (avatar_media_id)
  references public.media (id) on delete set null;
