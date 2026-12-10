-- =============================================================================
-- 0002  Identity: profiles, roles, authors
-- =============================================================================

create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  email         text not null,
  display_name  text not null,
  role          public.user_role not null default 'contributor',
  is_active     boolean not null default true,
  avatar_url    text,
  locale        public.locale_code not null default 'en',
  last_seen_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.profiles is 'One row per CMS login. The role drives every RLS policy.';

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- A new auth user becomes a contributor; the very first user becomes admin so
-- the installation can bootstrap itself without manual SQL.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  first_user boolean;
begin
  select not exists (select 1 from public.profiles) into first_user;
  insert into public.profiles (id, email, display_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(coalesce(new.email, 'user'), '@', 1)),
    case when first_user then 'admin'::public.user_role else 'contributor'::public.user_role end
  );
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Role helpers used by RLS. security definer so they can read profiles even
-- when the caller's own policies would not allow it.
-- ---------------------------------------------------------------------------
create or replace function public.current_role_name()
returns public.user_role language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid() and is_active;
$$;

create or replace function public.role_rank(r public.user_role)
returns integer language sql immutable as $$
  select case r
    when 'admin' then 4
    when 'editor' then 3
    when 'writer' then 2
    when 'contributor' then 1
  end;
$$;

-- true when the caller holds at least the given role
create or replace function public.has_role(minimum public.user_role)
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(public.role_rank(public.current_role_name()) >= public.role_rank(minimum), false);
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select public.current_role_name() is not null;
$$;

-- ---------------------------------------------------------------------------
-- Authors are editorial bylines. They may or may not map to a login, so guest
-- contributors and interview subjects can be credited without an account.
-- ---------------------------------------------------------------------------
create table public.authors (
  id             uuid primary key default gen_random_uuid(),
  profile_id     uuid unique references public.profiles (id) on delete set null,
  slug           text not null unique,
  name           text not null,
  name_ar        text,
  title          text,
  title_ar       text,
  bio            text,
  bio_ar         text,
  avatar_media_id uuid,
  email_public   text,
  links          jsonb not null default '[]'::jsonb, -- [{platform,url}]
  is_staff       boolean not null default true,
  is_public      boolean not null default true,
  sort_order     integer not null default 100,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create trigger authors_updated_at before update on public.authors
  for each row execute function public.set_updated_at();
create index authors_profile_idx on public.authors (profile_id);
