-- =============================================================================
-- 0005  Companies, products and projects directory
-- =============================================================================
create table public.companies (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  name             text not null,
  name_ar          text,
  kind             public.company_kind not null default 'product',
  status           public.company_status not null default 'active',
  parent_id        uuid references public.companies (id) on delete set null,
  tagline          text,
  tagline_ar       text,
  overview_html    text,                       -- sanitised rich text
  overview_html_ar text,
  industry         text,
  specialization   text,
  headquarters     text,
  founded_year     integer,
  website_url      text,
  logo_media_id    uuid references public.media (id) on delete set null,
  cover_media_id   uuid references public.media (id) on delete set null,
  is_affiliated    boolean not null default true,   -- owned by the publisher's group => disclosure
  is_featured      boolean not null default false,
  is_public        boolean not null default true,
  sort_order       integer not null default 100,
  seo_title        text,
  seo_description  text,
  created_by       uuid references public.profiles (id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create trigger companies_updated_at before update on public.companies
  for each row execute function public.set_updated_at();
create index companies_parent_idx on public.companies (parent_id);

create table public.company_links (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references public.companies (id) on delete cascade,
  platform    public.social_platform not null,
  url         text not null,
  label       text,
  is_verified boolean not null default false,
  sort_order  integer not null default 100
);
create index company_links_company_idx on public.company_links (company_id);

create table public.company_updates (
  id           uuid primary key default gen_random_uuid(),
  company_id   uuid not null references public.companies (id) on delete cascade,
  title        text not null,
  title_ar     text,
  body_html    text,
  body_html_ar text,
  kind         text not null default 'update',   -- release | milestone | announcement | update
  link_url     text,
  occurred_on  date not null default current_date,
  is_public    boolean not null default true,
  created_by   uuid references public.profiles (id) on delete set null,
  created_at   timestamptz not null default now()
);
create index company_updates_company_idx on public.company_updates (company_id, occurred_on desc);

create table public.company_achievements (
  id           uuid primary key default gen_random_uuid(),
  company_id   uuid not null references public.companies (id) on delete cascade,
  title        text not null,
  title_ar     text,
  description  text,
  achieved_on  date,
  evidence_url text,
  is_verified  boolean not null default false,   -- only verified achievements are shown
  verified_by  uuid references public.profiles (id) on delete set null,
  sort_order   integer not null default 100,
  created_at   timestamptz not null default now()
);
create index company_achievements_company_idx on public.company_achievements (company_id);

create table public.company_gallery (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references public.companies (id) on delete cascade,
  media_id    uuid not null references public.media (id) on delete cascade,
  caption     text,
  sort_order  integer not null default 100,
  unique (company_id, media_id)
);
