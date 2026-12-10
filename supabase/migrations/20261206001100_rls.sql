-- =============================================================================
-- 0011  Row Level Security
-- =============================================================================
-- Principles
--   * Anonymous visitors read only what is published/public.
--   * Every write needs a staff role; the minimum role is stated per policy.
--   * Writers and contributors can only touch their own drafts.
--   * Private fields (emails, IP hashes, internal notes) never reach the public
--     API because the web app reads public data through views/explicit columns.

alter table public.profiles              enable row level security;
alter table public.authors               enable row level security;
alter table public.media                 enable row level security;
alter table public.categories            enable row level security;
alter table public.tags                  enable row level security;
alter table public.companies             enable row level security;
alter table public.company_links         enable row level security;
alter table public.company_updates       enable row level security;
alter table public.company_achievements  enable row level security;
alter table public.company_gallery       enable row level security;
alter table public.articles              enable row level security;
alter table public.article_authors       enable row level security;
alter table public.article_tags          enable row level security;
alter table public.article_companies     enable row level security;
alter table public.article_related       enable row level security;
alter table public.article_revisions     enable row level security;
alter table public.editorial_events      enable row level security;
alter table public.corrections           enable row level security;
alter table public.reviews               enable row level security;
alter table public.submissions           enable row level security;
alter table public.form_rate_limits      enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.newsletter_issues     enable row level security;
alter table public.newsletter_deliveries enable row level security;
alter table public.site_settings         enable row level security;
alter table public.menus                 enable row level security;
alter table public.social_accounts       enable row level security;
alter table public.social_posts          enable row level security;
alter table public.placements            enable row level security;
alter table public.redirects             enable row level security;
alter table public.pages                 enable row level security;
alter table public.page_views            enable row level security;
alter table public.article_daily_stats   enable row level security;
alter table public.activity_logs         enable row level security;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------
create policy profiles_self_read on public.profiles for select
  using (id = auth.uid() or public.has_role('editor'));
create policy profiles_self_update on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid() and role = (select p.role from public.profiles p where p.id = auth.uid()));
create policy profiles_admin_all on public.profiles for all
  using (public.has_role('admin')) with check (public.has_role('admin'));

-- ---------------------------------------------------------------------------
-- authors
-- ---------------------------------------------------------------------------
create policy authors_public_read on public.authors for select
  using (is_public or public.is_staff());
create policy authors_editor_write on public.authors for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy authors_self_update on public.authors for update
  using (profile_id = auth.uid()) with check (profile_id = auth.uid());

-- ---------------------------------------------------------------------------
-- media
-- ---------------------------------------------------------------------------
create policy media_public_read on public.media for select using (true);
create policy media_staff_insert on public.media for insert
  with check (public.has_role('contributor') and uploaded_by = auth.uid());
create policy media_owner_update on public.media for update
  using (uploaded_by = auth.uid() or public.has_role('editor'))
  with check (uploaded_by = auth.uid() or public.has_role('editor'));
create policy media_editor_delete on public.media for delete using (public.has_role('editor'));

-- ---------------------------------------------------------------------------
-- taxonomy
-- ---------------------------------------------------------------------------
create policy categories_public_read on public.categories for select using (true);
create policy categories_editor_write on public.categories for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy tags_public_read on public.tags for select using (true);
create policy tags_writer_insert on public.tags for insert with check (public.has_role('writer'));
create policy tags_editor_write on public.tags for update using (public.has_role('editor'));
create policy tags_editor_delete on public.tags for delete using (public.has_role('editor'));

-- ---------------------------------------------------------------------------
-- companies
-- ---------------------------------------------------------------------------
create policy companies_public_read on public.companies for select
  using (is_public or public.is_staff());
create policy companies_editor_write on public.companies for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy company_links_read on public.company_links for select using (true);
create policy company_links_write on public.company_links for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy company_updates_read on public.company_updates for select
  using (is_public or public.is_staff());
create policy company_updates_write on public.company_updates for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy company_achievements_read on public.company_achievements for select
  using (is_verified or public.is_staff());
create policy company_achievements_write on public.company_achievements for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy company_gallery_read on public.company_gallery for select using (true);
create policy company_gallery_write on public.company_gallery for all
  using (public.has_role('editor')) with check (public.has_role('editor'));

-- ---------------------------------------------------------------------------
-- articles
-- ---------------------------------------------------------------------------
create or replace function public.can_edit_article(a public.articles)
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_role('editor')
      or (public.has_role('contributor') and a.created_by = auth.uid() and a.status in ('draft', 'changes_requested'))
      or (public.has_role('writer') and a.status in ('draft', 'changes_requested', 'in_review') and (
            a.created_by = auth.uid() or exists (
              select 1 from public.article_authors aa
              join public.authors au on au.id = aa.author_id
              where aa.article_id = a.id and au.profile_id = auth.uid())));
$$;

create policy articles_public_read on public.articles for select
  using ((status = 'published' and published_at <= now()) or public.can_edit_article(articles) or public.has_role('editor'));
create policy articles_staff_insert on public.articles for insert
  with check (public.has_role('contributor') and created_by = auth.uid()
              and status in ('draft', 'in_review'));
create policy articles_update on public.articles for update
  using (public.can_edit_article(articles))
  with check (
    public.has_role('editor')
    or status in ('draft', 'in_review')      -- writers/contributors cannot publish or schedule
  );
create policy articles_editor_delete on public.articles for delete using (public.has_role('editor'));

create policy article_authors_read on public.article_authors for select using (true);
create policy article_authors_write on public.article_authors for all
  using (exists (select 1 from public.articles a where a.id = article_id and public.can_edit_article(a)))
  with check (exists (select 1 from public.articles a where a.id = article_id and public.can_edit_article(a)));
create policy article_tags_read on public.article_tags for select using (true);
create policy article_tags_write on public.article_tags for all
  using (exists (select 1 from public.articles a where a.id = article_id and public.can_edit_article(a)))
  with check (exists (select 1 from public.articles a where a.id = article_id and public.can_edit_article(a)));
create policy article_companies_read on public.article_companies for select using (true);
create policy article_companies_write on public.article_companies for all
  using (exists (select 1 from public.articles a where a.id = article_id and public.can_edit_article(a)))
  with check (exists (select 1 from public.articles a where a.id = article_id and public.can_edit_article(a)));
create policy article_related_read on public.article_related for select using (true);
create policy article_related_write on public.article_related for all
  using (public.has_role('editor')) with check (public.has_role('editor'));

create policy article_revisions_read on public.article_revisions for select
  using (exists (select 1 from public.articles a where a.id = article_id and public.can_edit_article(a)));
create policy editorial_events_read on public.editorial_events for select using (public.is_staff());
create policy editorial_events_insert on public.editorial_events for insert
  with check (public.is_staff() and actor_id = auth.uid());
create policy corrections_public_read on public.corrections for select using (true);
create policy corrections_editor_write on public.corrections for all
  using (public.has_role('editor')) with check (public.has_role('editor'));

-- ---------------------------------------------------------------------------
-- reviews & submissions: anonymous insert, staff moderation
-- ---------------------------------------------------------------------------
create policy reviews_public_read on public.reviews for select
  using (status = 'published' or public.has_role('writer'));
create policy reviews_anon_insert on public.reviews for insert
  with check (status = 'pending' and source = 'web_form' and consent_to_publish = true);
create policy reviews_editor_write on public.reviews for update
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy reviews_editor_insert on public.reviews for insert
  with check (public.has_role('editor'));
create policy reviews_editor_delete on public.reviews for delete using (public.has_role('editor'));

create policy submissions_anon_insert on public.submissions for insert
  with check (status = 'new');
create policy submissions_staff_read on public.submissions for select using (public.has_role('writer'));
create policy submissions_editor_update on public.submissions for update
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy submissions_admin_delete on public.submissions for delete using (public.has_role('admin'));

-- rate-limit table: only via the security definer function
create policy form_rate_limits_none on public.form_rate_limits for all using (false);

-- ---------------------------------------------------------------------------
-- newsletter: the public API only inserts; confirm/unsubscribe go through the
-- server (service role) so tokens are never readable from the browser.
-- ---------------------------------------------------------------------------
create policy subscribers_anon_insert on public.newsletter_subscribers for insert
  with check (status = 'pending');
create policy subscribers_editor_read on public.newsletter_subscribers for select using (public.has_role('editor'));
create policy subscribers_editor_update on public.newsletter_subscribers for update
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy subscribers_admin_delete on public.newsletter_subscribers for delete using (public.has_role('admin'));

create policy issues_public_read on public.newsletter_issues for select
  using ((status = 'sent' and web_version) or public.has_role('writer'));
create policy issues_editor_write on public.newsletter_issues for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy deliveries_editor_read on public.newsletter_deliveries for select using (public.has_role('editor'));

-- ---------------------------------------------------------------------------
-- site configuration
-- ---------------------------------------------------------------------------
create policy site_settings_public_read on public.site_settings for select
  using (key not like 'private.%' or public.has_role('admin'));
create policy site_settings_admin_write on public.site_settings for all
  using (public.has_role('admin')) with check (public.has_role('admin'));
create policy menus_public_read on public.menus for select using (true);
create policy menus_editor_write on public.menus for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy social_accounts_public_read on public.social_accounts for select using (true);
create policy social_accounts_admin_write on public.social_accounts for all
  using (public.has_role('admin')) with check (public.has_role('admin'));
create policy social_posts_public_read on public.social_posts for select
  using (is_public or public.is_staff());
create policy social_posts_editor_write on public.social_posts for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy placements_public_read on public.placements for select using (true);
create policy placements_editor_write on public.placements for all
  using (public.has_role('editor')) with check (public.has_role('editor'));
create policy redirects_public_read on public.redirects for select using (is_active);
create policy redirects_admin_write on public.redirects for all
  using (public.has_role('admin')) with check (public.has_role('admin'));
create policy pages_public_read on public.pages for select
  using (status = 'published' or public.has_role('writer'));
create policy pages_editor_write on public.pages for all
  using (public.has_role('editor')) with check (public.has_role('editor'));

-- ---------------------------------------------------------------------------
-- analytics & audit: written by security definer functions / service role only
-- ---------------------------------------------------------------------------
create policy page_views_editor_read on public.page_views for select using (public.has_role('editor'));
create policy daily_stats_public_read on public.article_daily_stats for select using (true);
create policy activity_logs_admin_read on public.activity_logs for select using (public.has_role('editor'));
create policy activity_logs_staff_insert on public.activity_logs for insert
  with check (public.is_staff() and actor_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Grants (Supabase roles)
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on all tables in schema public to anon, authenticated;
grant insert, update, delete on all tables in schema public to authenticated;
grant insert on public.reviews, public.submissions, public.newsletter_subscribers to anon;
grant execute on function public.record_page_view(uuid, text, public.locale_code, text, text, text, text) to anon, authenticated;
grant execute on function public.trending_articles(public.locale_code, integer, integer) to anon, authenticated;
grant execute on function public.check_rate_limit(text, text, integer) to anon, authenticated;
grant execute on function public.slugify(text) to anon, authenticated;
revoke execute on function public.publish_due_articles() from anon, authenticated;
revoke execute on function public.purge_old_page_views() from anon, authenticated;
