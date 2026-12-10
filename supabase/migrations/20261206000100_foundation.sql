-- =============================================================================
-- 0001  Foundation: extensions, enums, helper functions
-- =============================================================================
-- Every migration in this folder is written to be applied in order with the
-- Supabase CLI (`supabase db push`) and is also replayable on a plain Postgres
-- 16 with the stubs in supabase/local-stubs.sql (used by `npm run db:check`).

create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";
create extension if not exists "unaccent";

-- ---------------------------------------------------------------------------
-- Enumerations
-- ---------------------------------------------------------------------------
create type public.user_role as enum ('admin', 'editor', 'writer', 'contributor');
create type public.locale_code as enum ('en', 'ar');
create type public.article_status as enum (
  'draft', 'in_review', 'changes_requested', 'approved', 'scheduled', 'published', 'archived'
);
create type public.article_kind as enum (
  'news', 'feature', 'analysis', 'explainer', 'interview', 'opinion',
  'company_news', 'customer_story', 'product_update', 'event'
);
create type public.disclosure_type as enum ('none', 'owned', 'sponsored', 'affiliate', 'partner');
create type public.media_kind as enum ('image', 'video', 'document', 'audio');
create type public.company_kind as enum ('holding', 'subsidiary', 'product', 'project', 'partner');
create type public.company_status as enum ('active', 'in_development', 'demo', 'retired');
create type public.review_kind as enum (
  'customer_review', 'testimonial', 'success_story', 'letter_of_appreciation',
  'partner_recommendation', 'product_feedback', 'customer_interview',
  'letter_to_editor', 'media_coverage'
);
create type public.moderation_status as enum ('pending', 'approved', 'rejected', 'published', 'archived');
create type public.submission_kind as enum (
  'story_pitch', 'press_release', 'letter', 'correction_request',
  'partnership', 'media_inquiry', 'contact', 'review'
);
create type public.submission_status as enum ('new', 'in_progress', 'closed', 'spam');
create type public.subscriber_status as enum ('pending', 'confirmed', 'unsubscribed', 'bounced', 'complained');
create type public.issue_status as enum ('draft', 'scheduled', 'sending', 'sent', 'failed');
create type public.social_platform as enum (
  'website', 'linkedin', 'instagram', 'facebook', 'x', 'youtube', 'tiktok', 'threads', 'whatsapp', 'other'
);
create type public.placement_slot as enum (
  'hero_lead', 'hero_secondary', 'editors_pick', 'featured_company',
  'featured_interview', 'featured_customer_story', 'featured_video', 'sidebar'
);

-- ---------------------------------------------------------------------------
-- Generic helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- Slugify: lower-case ASCII slug for Latin text. Arabic titles keep their
-- Unicode letters (Google indexes them fine); only whitespace/punctuation is
-- collapsed. Editors can always override the generated slug.
create or replace function public.slugify(input text)
returns text language sql immutable as $$
  select trim(both '-' from regexp_replace(
    lower(
      case
        when input ~ '[؀-ۿ]' then input
        else unaccent(input)
      end
    ),
    '[^a-z0-9؀-ۿ]+', '-', 'g'
  ));
$$;

create or replace function public.estimate_reading_minutes(body_text text)
returns integer language sql immutable as $$
  select greatest(1, ceil(
    coalesce(array_length(regexp_split_to_array(coalesce(body_text, ''), '\s+'), 1), 0) / 220.0
  ))::integer;
$$;

create or replace function public.word_count(body_text text)
returns integer language sql immutable as $$
  select coalesce(array_length(regexp_split_to_array(trim(coalesce(body_text, '')), '\s+'), 1), 0);
$$;
