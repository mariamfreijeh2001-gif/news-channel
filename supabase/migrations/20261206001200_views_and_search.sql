-- =============================================================================
-- 0012  Public read views and search
-- =============================================================================
-- A view that exposes only public columns of published articles, joined with
-- the data every list needs. The web app reads lists from here.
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
     from public.article_companies ac join public.companies co on co.id = ac.company_id where ac.article_id = a.id) as companies
from public.articles a
left join public.categories c on c.id = a.category_id
left join public.media m on m.id = a.cover_media_id
where a.status = 'published' and a.published_at <= now();

grant select on public.published_articles to anon, authenticated;

-- Full-text + trigram search over published articles.
create or replace function public.search_articles(p_query text, p_locale public.locale_code, p_limit integer default 20)
returns table (id uuid, rank real) language sql stable security definer set search_path = public as $$
  select a.id,
         (ts_rank(a.search_vector, websearch_to_tsquery('simple', p_query)) + similarity(a.title, p_query))::real as rank
    from public.articles a
   where a.status = 'published' and a.published_at <= now() and a.locale = p_locale
     and (a.search_vector @@ websearch_to_tsquery('simple', p_query) or a.title % p_query)
   order by rank desc
   limit p_limit;
$$;
grant execute on function public.search_articles(text, public.locale_code, integer) to anon, authenticated;

-- Possible duplicates for the editor: similar titles among all articles.
create or replace function public.similar_articles(p_title text, p_exclude uuid default null, p_limit integer default 5)
returns table (id uuid, title text, status public.article_status, similarity real)
language sql stable security definer set search_path = public as $$
  select a.id, a.title, a.status, similarity(a.title, p_title) as similarity
    from public.articles a
   where (p_exclude is null or a.id <> p_exclude) and similarity(a.title, p_title) > 0.3
   order by similarity desc
   limit p_limit;
$$;
grant execute on function public.similar_articles(text, uuid, integer) to authenticated;
