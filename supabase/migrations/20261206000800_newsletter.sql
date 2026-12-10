-- =============================================================================
-- 0008  Newsletter
-- =============================================================================
create table public.newsletter_subscribers (
  id               uuid primary key default gen_random_uuid(),
  email            text not null unique,
  locale           public.locale_code not null default 'en',
  status           public.subscriber_status not null default 'pending',
  confirm_token    text unique default encode(gen_random_bytes(24), 'hex'),
  source           text,                       -- homepage | article | footer | import
  interests        text[] not null default '{}',
  confirmed_at     timestamptz,
  unsubscribed_at  timestamptz,
  provider_contact_id text,                    -- Resend contact id (optional)
  ip_hash          text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create trigger newsletter_subscribers_updated_at before update on public.newsletter_subscribers
  for each row execute function public.set_updated_at();
create index newsletter_subscribers_status_idx on public.newsletter_subscribers (status);

create table public.newsletter_issues (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  locale         public.locale_code not null default 'en',
  subject        text not null,
  preheader      text,
  intro_html     text,
  body_json      jsonb,
  body_html      text,
  article_ids    uuid[] not null default '{}',
  status         public.issue_status not null default 'draft',
  scheduled_for  timestamptz,
  sent_at        timestamptz,
  recipients     integer not null default 0,
  provider_id    text,
  web_version    boolean not null default true,
  created_by     uuid references public.profiles (id) on delete set null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create trigger newsletter_issues_updated_at before update on public.newsletter_issues
  for each row execute function public.set_updated_at();

create table public.newsletter_deliveries (
  issue_id       uuid not null references public.newsletter_issues (id) on delete cascade,
  subscriber_id  uuid not null references public.newsletter_subscribers (id) on delete cascade,
  sent_at        timestamptz not null default now(),
  provider_message_id text,
  primary key (issue_id, subscriber_id)
);
