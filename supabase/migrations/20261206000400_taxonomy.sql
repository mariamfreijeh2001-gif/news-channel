-- =============================================================================
-- 0004  Taxonomy: categories and tags
-- =============================================================================
create table public.categories (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  name           text not null,
  name_ar        text,
  description    text,
  description_ar text,
  parent_id      uuid references public.categories (id) on delete set null,
  sort_order     integer not null default 100,
  show_in_nav    boolean not null default true,
  show_on_home   boolean not null default true,
  seo_title      text,
  seo_description text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create trigger categories_updated_at before update on public.categories
  for each row execute function public.set_updated_at();

create table public.tags (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       text not null,
  name_ar    text,
  created_at timestamptz not null default now()
);
