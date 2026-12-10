-- =============================================================================
-- 0014  Scheduled jobs (pg_cron when available; the Vercel cron route is the fallback)
-- =============================================================================
do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron;
    perform cron.schedule('publish-due-articles', '* * * * *', $job$ select public.publish_due_articles(); $job$);
    perform cron.schedule('purge-old-page-views', '15 3 * * *', $job$ select public.purge_old_page_views(); $job$);
  end if;
end $$;
