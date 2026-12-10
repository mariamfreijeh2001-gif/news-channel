-- =============================================================================
-- 0015  Editorial product reviews and labelled sample content
-- =============================================================================
-- Articles of kind 'review' carry a 0–10 score (one decimal), a one-line
-- verdict and pros/cons lists. Demonstration content is flagged with
-- is_sample so the page can label it and nothing sample is published by
-- accident.
--
-- The enum value is added in its own statement and is never referenced by name
-- in this file: Postgres refuses to use a value added in the same transaction,
-- and `supabase db push` wraps each migration in one. The check constraint
-- below therefore compares kind::text.
alter type public.article_kind add value if not exists 'review';

alter table public.articles
  add column if not exists review_score   numeric(3,1) check (review_score is null or (review_score >= 0 and review_score <= 10)),
  add column if not exists review_verdict text,
  add column if not exists review_pros    jsonb not null default '[]'::jsonb,   -- ["..."]
  add column if not exists review_cons    jsonb not null default '[]'::jsonb,   -- ["..."]
  add column if not exists is_sample      boolean not null default false;

-- A review without a score is not a review.
alter table public.articles
  add constraint articles_review_needs_score check (kind::text <> 'review' or review_score is not null);

-- Sample content is for previews only and never goes live.
alter table public.articles
  add constraint articles_sample_never_published check (not is_sample or status::text <> 'published');

comment on column public.articles.review_score   is 'Editorial review score, 0–10 with one decimal. Only for kind = review; the reviewer''s own, never supplied by the company reviewed.';
comment on column public.articles.review_verdict is 'One-line verdict shown beside the score (max ~140 characters).';
comment on column public.articles.review_pros    is 'JSON array of strings: what the reviewer liked.';
comment on column public.articles.review_cons    is 'JSON array of strings: what the reviewer did not like.';
comment on column public.articles.is_sample      is 'Demonstration content: labelled on the page and blocked from publication.';

-- Re-create the public view with the new columns appended (Postgres forbids
-- reordering or dropping columns in create or replace view). Definition copied
-- from 20261206001200_views_and_search.sql.
create or replace view public.published_articles
with (security_invoker = true) as
select
  a.id, a.locale, a.translation_group_id, a.slug, a.kicker, a.title, a.subtitle, a.excerpt,
  a.kind, a.disclosure, a.disclosure_note, a.is_featured, a.is_editors_pick, a.is_breaking,
  a.reading_minutes, a.word_count, a.published_at, a.updated_at, a.last_corrected_at,
  a.view_count, a.seo_title, a.seo_description, a.canonical_url, a.noindex, a.sources, a.key_facts,
  a.cover_caption, a.cover_credit,
  c.slug  as category_slug, c.name as category_name, c.name_ar as category_name_ar,
  m.url as cover_url, m.alt as cover_alt, m.alt_ar as cover_alt_ar, m.width as cover_width, m.height as cover_height,
  m.credit as cover_media_credit,
  (select coalesce(jsonb_agg(jsonb_build_object(
      'id', au.id, 'slug', au.slug, 'name', au.name, 'name_ar', au.name_ar, 'title', au.title, 'title_ar', au.title_ar,
      'avatar_url', am.url) order by aa.position), '[]'::jsonb)
     from public.article_authors aa
     join public.authors au on au.id = aa.author_id
     left join public.media am on am.id = au.avatar_media_id
    where aa.article_id = a.id) as authors,
  (select coalesce(jsonb_agg(jsonb_build_object('slug', t.slug, 'name', t.name, 'name_ar', t.name_ar)), '[]'::jsonb)
     from public.article_tags at_ join public.tags t on t.id = at_.tag_id where at_.article_id = a.id) as tags,
  (select coalesce(jsonb_agg(jsonb_build_object('slug', co.slug, 'name', co.name, 'is_affiliated', co.is_affiliated)), '[]'::jsonb)
     from public.article_companies ac join public.companies co on co.id = ac.company_id where ac.article_id = a.id) as companies,
  -- Appended by 20261210000100_reviews_and_samples.sql
  a.review_score, a.review_verdict, a.review_pros, a.review_cons, a.is_sample
from public.articles a
left join public.categories c on c.id = a.category_id
left join public.media m on m.id = a.cover_media_id
where a.status = 'published' and a.published_at <= now();

grant select on public.published_articles to anon, authenticated;
