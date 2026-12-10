-- =============================================================================
-- 0010  Readership analytics and administrative activity log
-- =============================================================================
-- Raw page views are kept for 90 days; daily aggregates are kept forever.
create table public.page_views (
  id            bigint generated always as identity primary key,
  article_id    uuid references public.articles (id) on delete cascade,
  path          text not null,
  locale        public.locale_code,
  visitor_hash  text not null,               -- sha256(ip + ua + daily salt), never the IP
  referrer_host text,
  country       text,
  device        text,
  viewed_at     timestamptz not null default now()
);
create index page_views_article_idx on public.page_views (article_id, viewed_at desc);
create index page_views_time_idx on public.page_views (viewed_at);

create table public.article_daily_stats (
  article_id  uuid not null references public.articles (id) on delete cascade,
  day         date not null,
  views       integer not null default 0,
  visitors    integer not null default 0,
  primary key (article_id, day)
);

create or replace function public.record_page_view(
  p_article_id uuid, p_path text, p_locale public.locale_code, p_visitor_hash text,
  p_referrer_host text default null, p_country text default null, p_device text default null
) returns void language plpgsql security definer set search_path = public as $$
declare
  seen_today boolean;
begin
  if p_article_id is not null then
    select exists (
      select 1 from public.page_views
      where article_id = p_article_id and visitor_hash = p_visitor_hash
        and viewed_at >= date_trunc('day', now())
    ) into seen_today;
  else
    seen_today := true;
  end if;

  insert into public.page_views (article_id, path, locale, visitor_hash, referrer_host, country, device)
  values (p_article_id, p_path, p_locale, p_visitor_hash, p_referrer_host, p_country, p_device);

  if p_article_id is not null then
    insert into public.article_daily_stats (article_id, day, views, visitors)
    values (p_article_id, current_date, 1, case when seen_today then 0 else 1 end)
    on conflict (article_id, day) do update
      set views = public.article_daily_stats.views + 1,
          visitors = public.article_daily_stats.visitors + (case when seen_today then 0 else 1 end);
    update public.articles set view_count = view_count + 1 where id = p_article_id;
  end if;
end $$;

-- Trending = most viewed published articles over the last N days.
create or replace function public.trending_articles(p_locale public.locale_code, p_days integer default 7, p_limit integer default 6)
returns table (article_id uuid, views bigint) language sql stable security definer set search_path = public as $$
  select s.article_id, sum(s.views)::bigint as views
    from public.article_daily_stats s
    join public.articles a on a.id = s.article_id
   where a.status = 'published' and a.published_at <= now() and a.locale = p_locale
     and s.day >= current_date - p_days
   group by s.article_id
   order by views desc
   limit p_limit;
$$;

create or replace function public.purge_old_page_views()
returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  with d as (delete from public.page_views where viewed_at < now() - interval '90 days' returning 1)
  select count(*) into n from d;
  return n;
end $$;

-- ---------------------------------------------------------------------------
-- Activity log: every administrative change the app performs.
-- ---------------------------------------------------------------------------
create table public.activity_logs (
  id           bigint generated always as identity primary key,
  actor_id     uuid references public.profiles (id) on delete set null,
  action       text not null,                 -- article.publish, media.upload, settings.update...
  entity_type  text not null,
  entity_id    text,
  summary      text,
  diff         jsonb,
  ip_hash      text,
  created_at   timestamptz not null default now()
);
create index activity_logs_created_idx on public.activity_logs (created_at desc);
create index activity_logs_entity_idx on public.activity_logs (entity_type, entity_id);
