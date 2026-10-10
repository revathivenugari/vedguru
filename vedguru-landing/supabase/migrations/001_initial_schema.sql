-- =============================================================================
-- VedGuru — Initial Schema
-- Migration: 001_initial_schema.sql
-- Run this first in Supabase SQL Editor
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. PROFILES
--    One row per user. Extends auth.users (created by Supabase Auth).
--    role: 'guru' | 'shishya' | 'admin'
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id                  uuid        primary key references auth.users(id) on delete cascade,
  email               text        not null,
  role                text        not null default 'shishya'
                                  check (role in ('guru', 'shishya', 'admin')),
  full_name           text,
  avatar_url          text,
  onboarding_complete boolean     not null default false,
  is_suspended        boolean     not null default false,
  created_at          timestamptz not null default now()
);

comment on table public.profiles is
  'Public user profile — 1:1 with auth.users. Role determines access level.';

-- -----------------------------------------------------------------------------
-- 2. GURU_PROFILES
--    Extended profile for users with role = 'guru'.
--    Filled in during onboarding (/onboarding/guru).
-- -----------------------------------------------------------------------------
create table if not exists public.guru_profiles (
  id               uuid        primary key default gen_random_uuid(),
  user_id          uuid        unique not null references public.profiles(id) on delete cascade,
  display_name     text        not null,
  location         text,
  bio              text,
  lineage          text,                   -- sampradaya / tradition
  credentials      text,                   -- qualifications / training
  years_experience integer,
  hourly_rate      numeric(10,2),
  languages        text[]      not null default '{}',
  specializations  text[]      not null default '{}',
  available_days   text[]      not null default '{}',
  time_slots       text[]      not null default '{}',
  is_verified      boolean     not null default false,  -- set true by admin
  is_active        boolean     not null default true,
  created_at       timestamptz not null default now()
);

comment on table public.guru_profiles is
  'Extended profile for Gurus. Populated during onboarding. Verified by admin.';

-- -----------------------------------------------------------------------------
-- 3. SHISHYA_PROFILES
--    Extended profile for users with role = 'shishya'.
--    Filled in during onboarding (/onboarding/shishya).
-- -----------------------------------------------------------------------------
create table if not exists public.shishya_profiles (
  id                  uuid        primary key default gen_random_uuid(),
  user_id             uuid        unique not null references public.profiles(id) on delete cascade,
  display_name        text        not null,
  age                 integer,
  location            text,
  language_preference text,
  learning_goals      text[]      not null default '{}',
  skill_level         text        check (skill_level in ('beginner', 'some_exposure', 'practiced')),
  guru_preference     text        check (guru_preference in ('any', 'senior', 'modern', 'same_region')),
  created_at          timestamptz not null default now()
);

comment on table public.shishya_profiles is
  'Extended profile for Shishyas (students). Populated during onboarding.';

-- -----------------------------------------------------------------------------
-- 4. COURSES
--    Created by Gurus. Has status: draft → active → archived.
--    enrolled_count is maintained automatically by trigger (see 002_triggers).
-- -----------------------------------------------------------------------------
create table if not exists public.courses (
  id                uuid        primary key default gen_random_uuid(),
  guru_id           uuid        not null references public.guru_profiles(id) on delete cascade,
  title             text        not null,
  description       text,
  level             text        check (level in ('beginner', 'intermediate', 'advanced')),
  language          text,
  max_students      integer     not null default 5,
  price_per_session numeric(10,2),
  total_sessions    integer,
  status            text        not null default 'draft'
                                check (status in ('draft', 'active', 'archived')),
  emoji             text        not null default '🌅',
  enrolled_count    integer     not null default 0,
  created_at        timestamptz not null default now()
);

comment on table public.courses is
  'Courses created by Gurus. Syllabus stored in lessons table.';

-- -----------------------------------------------------------------------------
-- 5. LESSONS
--    Ordered syllabus entries for a course (the syllabus).
--    number is the lesson order within the course (1-based, unique per course).
-- -----------------------------------------------------------------------------
create table if not exists public.lessons (
  id          uuid        primary key default gen_random_uuid(),
  course_id   uuid        not null references public.courses(id) on delete cascade,
  number      integer     not null,
  title       text        not null,
  description text,
  duration    integer,                -- minutes
  type        text        check (type in ('lecture', 'practice', 'assessment', 'qa')),
  created_at  timestamptz not null default now(),
  unique (course_id, number)
);

comment on table public.lessons is
  'Individual lessons that make up a course syllabus. Ordered by number.';

-- -----------------------------------------------------------------------------
-- 6. ENROLLMENTS
--    Join table: one shishya ↔ one course.
--    sessions_completed increments automatically via trigger (see 002_triggers).
-- -----------------------------------------------------------------------------
create table if not exists public.enrollments (
  id                 uuid        primary key default gen_random_uuid(),
  shishya_id         uuid        not null references public.shishya_profiles(id) on delete cascade,
  course_id          uuid        not null references public.courses(id) on delete cascade,
  sessions_completed integer     not null default 0,
  joined_at          timestamptz not null default now(),
  unique (shishya_id, course_id)
);

comment on table public.enrollments is
  'Links a shishya to a course. Tracks progress via sessions_completed.';

-- -----------------------------------------------------------------------------
-- 7. SESSIONS
--    Individual class instances within an enrollment.
--    Each session maps to one lesson in the course syllabus.
--    Completing a session fires a trigger to increment sessions_completed.
-- -----------------------------------------------------------------------------
create table if not exists public.sessions (
  id            uuid        primary key default gen_random_uuid(),
  enrollment_id uuid        not null references public.enrollments(id) on delete cascade,
  lesson_id     uuid        references public.lessons(id) on delete set null,
  scheduled_at  timestamptz,
  completed_at  timestamptz,
  status        text        not null default 'scheduled'
                            check (status in ('scheduled', 'completed', 'cancelled')),
  created_at    timestamptz not null default now()
);

comment on table public.sessions is
  'Individual class sessions. Status: scheduled → completed / cancelled.';

-- -----------------------------------------------------------------------------
-- 8. SESSION_NOTES
--    Notes written by the Guru after each session.
--    Visible to the enrolled shishya via their Notes tab.
-- -----------------------------------------------------------------------------
create table if not exists public.session_notes (
  id            uuid        primary key default gen_random_uuid(),
  session_id    uuid        references public.sessions(id) on delete cascade,
  enrollment_id uuid        references public.enrollments(id) on delete cascade,
  lesson_id     uuid        references public.lessons(id) on delete set null,
  guru_id       uuid        not null references public.guru_profiles(id) on delete cascade,
  content       text,
  highlights    text[]      not null default '{}',
  homework      text,
  created_at    timestamptz not null default now()
);

comment on table public.session_notes is
  'Post-session notes written by the Guru. Read-only for the shishya.';

-- -----------------------------------------------------------------------------
-- 9. MESSAGES
--    Direct messages between any two users (guru ↔ shishya, admin ↔ anyone).
--    Threads are derived from unique (sender_id, receiver_id) pairs.
-- -----------------------------------------------------------------------------
create table if not exists public.messages (
  id          uuid        primary key default gen_random_uuid(),
  sender_id   uuid        not null references public.profiles(id) on delete cascade,
  receiver_id uuid        not null references public.profiles(id) on delete cascade,
  text        text        not null,
  read_at     timestamptz,           -- null = unread
  created_at  timestamptz not null default now()
);

comment on table public.messages is
  'Direct messages between users. Threads derived from sender/receiver pairs.';

-- Index for fast thread queries
create index if not exists idx_messages_sender   on public.messages (sender_id,   created_at desc);
create index if not exists idx_messages_receiver on public.messages (receiver_id, created_at desc);

-- -----------------------------------------------------------------------------
-- 10. RATINGS
--     Shishya rates a Guru after completing a course (one rating per enrollment).
-- -----------------------------------------------------------------------------
create table if not exists public.ratings (
  id            uuid        primary key default gen_random_uuid(),
  enrollment_id uuid        unique references public.enrollments(id) on delete cascade,
  guru_id       uuid        not null references public.guru_profiles(id) on delete cascade,
  shishya_id    uuid        not null references public.shishya_profiles(id) on delete cascade,
  score         integer     not null check (score between 1 and 5),
  review        text,
  created_at    timestamptz not null default now()
);

comment on table public.ratings is
  'Shishya rates a Guru after completing a course. One rating per enrollment.';

-- -----------------------------------------------------------------------------
-- 11. ARTICLES
--     Blog / learning articles managed by Admin.
--     Displayed in the Shishya dashboard Blog tab.
-- -----------------------------------------------------------------------------
create table if not exists public.articles (
  id           uuid        primary key default gen_random_uuid(),
  emoji        text,
  tag          text,
  tag_color    text,
  tag_bg       text,
  title        text        not null,
  excerpt      text,
  read_time    text,
  content      text,
  published_at timestamptz not null default now(),
  created_at   timestamptz not null default now()
);

comment on table public.articles is
  'Blog articles shown in the Shishya dashboard. Created and managed by Admin.';

-- -----------------------------------------------------------------------------
-- 12. WAITLIST
--     Landing page sign-ups. Already used by /api/waitlist route.
--     Using CREATE TABLE IF NOT EXISTS — safe to re-run.
-- -----------------------------------------------------------------------------
create table if not exists public.waitlist (
  id         uuid        primary key default gen_random_uuid(),
  name       text        not null,
  email      text        not null unique,
  phone      text,
  role       text        not null default 'student',
  created_at timestamptz not null default now()
);

comment on table public.waitlist is
  'Landing page waitlist sign-ups. Managed via /api/waitlist route.';
