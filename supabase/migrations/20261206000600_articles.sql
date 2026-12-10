-- =============================================================================
-- 0006  Articles, bylines, revisions and the editorial workflow
-- =============================================================================
create table public.articles (
  id                    uuid primary key default gen_random_uuid(),
  locale                public.locale_code not null default 'en',
  -- Articles that are translations of each other share a translation_group_id.
  translation_group_id  uuid not null default gen_random_uuid(),
  slug                  text not null,
  kicker                text,                       -- short label above the headline
  title                 text not null,
  subtitle              text,                       -- the dek
  excerpt               text,                       -- summary used in lists, feeds, meta
  body_json             jsonb,                      -- Tiptap/ProseMirror document
  body_html             text,                       -- sanitised render of body_json
  body_text             text,                       -- plain text for search & counts
  cover_media_id        uuid references public.media (id) on delete set null,
  cover_caption         text,
  cover_credit          text,
  category_id           uuid references public.categories (id) on delete set null,
  kind                  public.article_kind not null default 'news',
  status                public.article_status not null default 'draft',
  disclosure            public.disclosure_type not null default 'none',
  disclosure_note       text,
  is_featured           boolean not null default false,
  is_editors_pick       boolean not null default false,
  is_breaking           boolean not null default false,
  allow_comments        boolean not null default false,
  reading_minutes       integer not null default 1,
  word_count            integer not null default 0,
  sources               jsonb not null default '[]'::jsonb,   -- [{title,url,publisher,accessed}]
  key_facts             jsonb not null default '[]'::jsonb,   -- [{label,value,source}] for stat blocks
  seo_title             text,
  seo_description       text,
  canonical_url         text,
  og_media_id           uuid references public.media (id) on delete set null,
  noindex               boolean not null default false,
  scheduled_for         timestamptz,
  published_at          timestamptz,
  last_corrected_at     timestamptz,
  view_count            bigint not null default 0,
  created_by            uuid references public.profiles (id) on delete set null,
  updated_by            uuid references public.profiles (id) on delete set null,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  search_vector         tsvector generated always as (
    setweight(to_tsvector('simple', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(subtitle, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(excerpt, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(body_text, '')), 'C')
  ) stored,
  constraint articles_slug_locale_unique unique (locale, slug),
  constraint articles_published_needs_date check (status <> 'published' or published_at is not null),
  constraint articles_scheduled_needs_date check (status <> 'scheduled' or scheduled_for is not null)
);
create trigger articles_updated_at before update on public.articles
  for each row execute function public.set_updated_at();

create index articles_public_list_idx on public.articles (locale, status, published_at desc);
create index articles_category_idx on public.articles (category_id, published_at desc);
create index articles_group_idx on public.articles (translation_group_id);
create index articles_search_idx on public.articles using gin (search_vector);
create index articles_title_trgm_idx on public.articles using gin (title gin_trgm_ops);
create index articles_scheduled_idx on public.articles (scheduled_for) where status = 'scheduled';

-- Derived counters are always computed from the text so they cannot drift.
create or replace function public.articles_before_write()
returns trigger language plpgsql as $$
begin
  if new.slug is null or new.slug = '' then
    new.slug := public.slugify(new.title);
  end if;
  new.word_count := public.word_count(new.body_text);
  new.reading_minutes := public.estimate_reading_minutes(new.body_text);
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end $$;
create trigger articles_before_write before insert or update on public.articles
  for each row execute function public.articles_before_write();

-- ---------------------------------------------------------------------------
-- Bylines, tags, company relations
-- ---------------------------------------------------------------------------
create table public.article_authors (
  article_id uuid not null references public.articles (id) on delete cascade,
  author_id  uuid not null references public.authors (id) on delete cascade,
  position   integer not null default 0,
  primary key (article_id, author_id)
);
create index article_authors_author_idx on public.article_authors (author_id);

create table public.article_tags (
  article_id uuid not null references public.articles (id) on delete cascade,
  tag_id     uuid not null references public.tags (id) on delete cascade,
  primary key (article_id, tag_id)
);
create index article_tags_tag_idx on public.article_tags (tag_id);

create table public.article_companies (
  article_id uuid not null references public.articles (id) on delete cascade,
  company_id uuid not null references public.companies (id) on delete cascade,
  primary key (article_id, company_id)
);
create index article_companies_company_idx on public.article_companies (company_id);

-- Related articles can be curated; otherwise they are computed from tags/category.
create table public.article_related (
  article_id  uuid not null references public.articles (id) on delete cascade,
  related_id  uuid not null references public.articles (id) on delete cascade,
  position    integer not null default 0,
  primary key (article_id, related_id),
  check (article_id <> related_id)
);

-- ---------------------------------------------------------------------------
-- Revision history: a full snapshot per save that changed content.
-- ---------------------------------------------------------------------------
create table public.article_revisions (
  id             uuid primary key default gen_random_uuid(),
  article_id     uuid not null references public.articles (id) on delete cascade,
  version        integer not null,
  snapshot       jsonb not null,            -- title, subtitle, excerpt, body_json, body_html, seo...
  change_summary text,
  created_by     uuid references public.profiles (id) on delete set null,
  created_at     timestamptz not null default now(),
  unique (article_id, version)
);
create index article_revisions_article_idx on public.article_revisions (article_id, version desc);

create or replace function public.snapshot_article_revision()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  next_version integer;
begin
  if tg_op = 'UPDATE' and (
    new.title is not distinct from old.title and
    new.subtitle is not distinct from old.subtitle and
    new.excerpt is not distinct from old.excerpt and
    new.body_json is not distinct from old.body_json and
    new.kicker is not distinct from old.kicker and
    new.seo_title is not distinct from old.seo_title and
    new.seo_description is not distinct from old.seo_description
  ) then
    return new;
  end if;
  select coalesce(max(version), 0) + 1 into next_version
    from public.article_revisions where article_id = new.id;
  insert into public.article_revisions (article_id, version, snapshot, created_by)
  values (new.id, next_version, jsonb_build_object(
    'title', new.title, 'subtitle', new.subtitle, 'kicker', new.kicker,
    'excerpt', new.excerpt, 'body_json', new.body_json, 'body_html', new.body_html,
    'seo_title', new.seo_title, 'seo_description', new.seo_description,
    'status', new.status
  ), coalesce(new.updated_by, auth.uid()));
  return new;
end $$;
create trigger articles_snapshot_revision after insert or update on public.articles
  for each row execute function public.snapshot_article_revision();

-- ---------------------------------------------------------------------------
-- Editorial events: the approval workflow trail shown in the CMS.
-- ---------------------------------------------------------------------------
create table public.editorial_events (
  id          uuid primary key default gen_random_uuid(),
  article_id  uuid not null references public.articles (id) on delete cascade,
  event       text not null,        -- submitted | approved | changes_requested | scheduled | published | unpublished | note
  note        text,
  from_status public.article_status,
  to_status   public.article_status,
  actor_id    uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now()
);
create index editorial_events_article_idx on public.editorial_events (article_id, created_at desc);

create or replace function public.log_status_change()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and new.status is distinct from old.status then
    insert into public.editorial_events (article_id, event, from_status, to_status, actor_id)
    values (new.id, new.status::text, old.status, new.status, coalesce(new.updated_by, auth.uid()));
  end if;
  return new;
end $$;
create trigger articles_log_status after update on public.articles
  for each row execute function public.log_status_change();

-- ---------------------------------------------------------------------------
-- Corrections are public. A correction note is appended to the article page.
-- ---------------------------------------------------------------------------
create table public.corrections (
  id           uuid primary key default gen_random_uuid(),
  article_id   uuid not null references public.articles (id) on delete cascade,
  note         text not null,
  note_ar      text,
  corrected_at timestamptz not null default now(),
  created_by   uuid references public.profiles (id) on delete set null
);
create index corrections_article_idx on public.corrections (article_id);

-- ---------------------------------------------------------------------------
-- Scheduled publishing. Called by pg_cron (if enabled) or by the /api/cron
-- route on Vercel. Idempotent.
-- ---------------------------------------------------------------------------
create or replace function public.publish_due_articles()
returns integer language plpgsql security definer set search_path = public as $$
declare
  n integer;
begin
  with due as (
    update public.articles
       set status = 'published',
           published_at = coalesce(published_at, scheduled_for, now())
     where status = 'scheduled' and scheduled_for <= now()
     returning id
  )
  select count(*) into n from due;
  return n;
end $$;
