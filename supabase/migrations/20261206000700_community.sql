-- =============================================================================
-- 0007  Reviews, testimonials, letters and inbound submissions
-- =============================================================================
create table public.reviews (
  id                  uuid primary key default gen_random_uuid(),
  kind                public.review_kind not null default 'customer_review',
  locale              public.locale_code not null default 'en',
  company_id          uuid references public.companies (id) on delete set null,
  article_id          uuid references public.articles (id) on delete set null,  -- linked interview / story
  headline            text,
  body                text not null,
  rating              smallint check (rating between 1 and 5),
  author_name         text not null,
  author_title        text,
  author_organization text,
  author_email        text,                    -- private; never rendered
  author_media_id     uuid references public.media (id) on delete set null,
  external_url        text,                    -- for media coverage / public source
  external_outlet     text,
  consent_to_publish  boolean not null default false,
  is_verified         boolean not null default false,
  verification_note   text,                    -- how the editor verified (internal)
  status              public.moderation_status not null default 'pending',
  source              text not null default 'web_form',   -- web_form | editorial | import
  ip_hash             text,
  submitted_at        timestamptz not null default now(),
  moderated_by        uuid references public.profiles (id) on delete set null,
  moderated_at        timestamptz,
  published_at        timestamptz,
  is_featured         boolean not null default false,
  sort_order          integer not null default 100
);
create index reviews_status_idx on public.reviews (status, published_at desc);
create index reviews_company_idx on public.reviews (company_id);

create table public.submissions (
  id            uuid primary key default gen_random_uuid(),
  kind          public.submission_kind not null,
  name          text not null,
  email         text not null,
  organization  text,
  phone         text,
  subject       text,
  message       text not null,
  article_id    uuid references public.articles (id) on delete set null,  -- e.g. correction request
  attachments   jsonb not null default '[]'::jsonb,   -- [{media_id,name}]
  status        public.submission_status not null default 'new',
  assigned_to   uuid references public.profiles (id) on delete set null,
  internal_note text,
  ip_hash       text,
  user_agent    text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger submissions_updated_at before update on public.submissions
  for each row execute function public.set_updated_at();
create index submissions_status_idx on public.submissions (status, created_at desc);

-- Rate limiting for anonymous forms (per hashed IP and form kind).
create table public.form_rate_limits (
  ip_hash     text not null,
  form        text not null,
  window_start timestamptz not null default date_trunc('hour', now()),
  hits        integer not null default 1,
  primary key (ip_hash, form, window_start)
);

create or replace function public.check_rate_limit(p_ip_hash text, p_form text, p_limit integer)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  current_hits integer;
begin
  insert into public.form_rate_limits (ip_hash, form)
  values (p_ip_hash, p_form)
  on conflict (ip_hash, form, window_start)
  do update set hits = public.form_rate_limits.hits + 1
  returning hits into current_hits;
  delete from public.form_rate_limits where window_start < now() - interval '1 day';
  return current_hits <= p_limit;
end $$;
