-- =============================================================================
-- 0009  Site configuration: settings, menus, social, placements, redirects, pages
-- =============================================================================
create table public.site_settings (
  key         text primary key,
  value       jsonb not null,
  description text,
  updated_by  uuid references public.profiles (id) on delete set null,
  updated_at  timestamptz not null default now()
);

create table public.menus (
  id        uuid primary key default gen_random_uuid(),
  location  text not null unique,            -- primary | footer_sections | footer_about | topbar
  items     jsonb not null default '[]'::jsonb, -- [{label,label_ar,href,children:[...]}]
  updated_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now()
);

-- The publication's own official accounts (companies have company_links).
create table public.social_accounts (
  id          uuid primary key default gen_random_uuid(),
  platform    public.social_platform not null,
  handle      text,
  url         text not null,
  label       text,
  show_in_header boolean not null default false,
  show_in_footer boolean not null default true,
  sort_order  integer not null default 100
);

-- Curated social posts and videos displayed on the site via official embeds.
create table public.social_posts (
  id           uuid primary key default gen_random_uuid(),
  platform     public.social_platform not null,
  url          text not null unique,
  title        text,
  embed_html   text,                       -- official oEmbed markup (sanitised allow-list)
  thumbnail_media_id uuid references public.media (id) on delete set null,
  company_id   uuid references public.companies (id) on delete set null,
  posted_at    timestamptz,
  is_featured  boolean not null default false,
  is_public    boolean not null default true,
  sort_order   integer not null default 100,
  created_by   uuid references public.profiles (id) on delete set null,
  created_at   timestamptz not null default now()
);

-- Homepage and section placements chosen by editors.
create table public.placements (
  id          uuid primary key default gen_random_uuid(),
  slot        public.placement_slot not null,
  locale      public.locale_code not null default 'en',
  article_id  uuid references public.articles (id) on delete cascade,
  company_id  uuid references public.companies (id) on delete cascade,
  social_post_id uuid references public.social_posts (id) on delete cascade,
  position    integer not null default 0,
  starts_at   timestamptz,
  ends_at     timestamptz,
  created_by  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  check (num_nonnulls(article_id, company_id, social_post_id) = 1)
);
create index placements_slot_idx on public.placements (locale, slot, position);

create table public.redirects (
  id          uuid primary key default gen_random_uuid(),
  from_path   text not null unique,
  to_path     text not null,
  status_code smallint not null default 301 check (status_code in (301, 302, 307, 308)),
  is_active   boolean not null default true,
  hits        bigint not null default 0,
  note        text,
  created_by  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now()
);

-- Static editorial pages (About, Editorial standards, Corrections policy, Privacy, Terms...)
create table public.pages (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null,
  locale      public.locale_code not null default 'en',
  title       text not null,
  subtitle    text,
  body_json   jsonb,
  body_html   text,
  status      public.article_status not null default 'draft',
  seo_title   text,
  seo_description text,
  show_in_footer boolean not null default false,
  sort_order  integer not null default 100,
  updated_by  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (locale, slug)
);
create trigger pages_updated_at before update on public.pages
  for each row execute function public.set_updated_at();
