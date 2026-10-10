-- =============================================================================
-- VedGuru — Row Level Security (RLS) Policies
-- Migration: 003_rls_policies.sql
-- Run AFTER 002_triggers.sql
--
-- Role matrix:
--   admin   → full access to everything
--   guru    → owns courses/lessons/sessions/notes, reads enrolled shishyas
--   shishya → reads own enrollments/notes/messages, public course listings
--
-- Helper: auth.uid() returns the UUID of the currently authenticated user.
-- All policies assume profiles.id = auth.uid() (set up by handle_new_user trigger).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Enable RLS on every table
-- -----------------------------------------------------------------------------
alter table public.profiles         enable row level security;
alter table public.guru_profiles    enable row level security;
alter table public.shishya_profiles enable row level security;
alter table public.courses          enable row level security;
alter table public.lessons          enable row level security;
alter table public.enrollments      enable row level security;
alter table public.sessions         enable row level security;
alter table public.session_notes    enable row level security;
alter table public.messages         enable row level security;
alter table public.ratings          enable row level security;
alter table public.articles         enable row level security;
alter table public.waitlist         enable row level security;


-- =============================================================================
-- HELPER FUNCTIONS
-- Small inline helpers used across policies to avoid repetition.
-- =============================================================================

-- Returns true if the calling user has role = 'admin'
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Returns the guru_profiles.id for the calling user (null if not a guru)
create or replace function public.my_guru_id()
returns uuid
language sql
security definer
stable
as $$
  select id from public.guru_profiles where user_id = auth.uid();
$$;

-- Returns the shishya_profiles.id for the calling user (null if not a shishya)
create or replace function public.my_shishya_id()
returns uuid
language sql
security definer
stable
as $$
  select id from public.shishya_profiles where user_id = auth.uid();
$$;


-- =============================================================================
-- 1. PROFILES
-- =============================================================================

-- Drop existing policies (idempotent re-runs)
drop policy if exists "profiles: public read"    on public.profiles;
drop policy if exists "profiles: insert own"     on public.profiles;
drop policy if exists "profiles: update own"     on public.profiles;
drop policy if exists "profiles: admin all"      on public.profiles;

-- Anyone (including unauthenticated) can read profiles — needed for guru listings
create policy "profiles: public read"
  on public.profiles for select
  using (true);

-- Users can only insert their own profile row (handle_new_user trigger does this,
-- but this policy is the safety net for direct inserts)
create policy "profiles: insert own"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Users can update only their own profile (name, avatar, etc.)
create policy "profiles: update own"
  on public.profiles for update
  using (auth.uid() = id);

-- Admins can do anything (update role, suspend users, etc.)
create policy "profiles: admin all"
  on public.profiles for all
  using (public.is_admin());


-- =============================================================================
-- 2. GURU_PROFILES
-- =============================================================================

drop policy if exists "guru_profiles: public read"   on public.guru_profiles;
drop policy if exists "guru_profiles: insert own"    on public.guru_profiles;
drop policy if exists "guru_profiles: update own"    on public.guru_profiles;
drop policy if exists "guru_profiles: admin all"     on public.guru_profiles;

-- All guru profiles are publicly readable (for the browse-gurus feature)
create policy "guru_profiles: public read"
  on public.guru_profiles for select
  using (true);

-- Only the guru themselves can create their own profile
create policy "guru_profiles: insert own"
  on public.guru_profiles for insert
  with check (auth.uid() = user_id);

-- Gurus can update their own profile; admins can update any (e.g. set is_verified)
create policy "guru_profiles: update own"
  on public.guru_profiles for update
  using (auth.uid() = user_id or public.is_admin());

-- Admins have full access (delete suspended gurus, etc.)
create policy "guru_profiles: admin all"
  on public.guru_profiles for all
  using (public.is_admin());


-- =============================================================================
-- 3. SHISHYA_PROFILES
-- =============================================================================

drop policy if exists "shishya_profiles: own all"    on public.shishya_profiles;
drop policy if exists "shishya_profiles: guru read"  on public.shishya_profiles;
drop policy if exists "shishya_profiles: admin all"  on public.shishya_profiles;

-- Shishyas can do everything with their own profile
create policy "shishya_profiles: own all"
  on public.shishya_profiles for all
  using (auth.uid() = user_id);

-- Gurus can read profiles of shishyas enrolled in their courses
create policy "shishya_profiles: guru read"
  on public.shishya_profiles for select
  using (
    exists (
      select 1
      from   public.enrollments   e
      join   public.courses       c  on c.id  = e.course_id
      join   public.guru_profiles gp on gp.id = c.guru_id
      where  e.shishya_id = shishya_profiles.id
        and  gp.user_id   = auth.uid()
    )
  );

-- Admins have full access
create policy "shishya_profiles: admin all"
  on public.shishya_profiles for all
  using (public.is_admin());


-- =============================================================================
-- 4. COURSES
-- =============================================================================

drop policy if exists "courses: public read active"  on public.courses;
drop policy if exists "courses: guru read own"       on public.courses;
drop policy if exists "courses: guru insert"         on public.courses;
drop policy if exists "courses: guru update own"     on public.courses;
drop policy if exists "courses: admin all"           on public.courses;

-- Anyone can read active courses (for the public browse/landing page)
create policy "courses: public read active"
  on public.courses for select
  using (status = 'active');

-- Gurus can read all their own courses regardless of status (draft, archived)
create policy "courses: guru read own"
  on public.courses for select
  using (public.my_guru_id() = guru_id);

-- Gurus can create courses (only for themselves)
create policy "courses: guru insert"
  on public.courses for insert
  with check (public.my_guru_id() = guru_id);

-- Gurus can update/archive their own courses
create policy "courses: guru update own"
  on public.courses for update
  using (public.my_guru_id() = guru_id);

-- Admins have full access
create policy "courses: admin all"
  on public.courses for all
  using (public.is_admin());


-- =============================================================================
-- 5. LESSONS
-- =============================================================================

drop policy if exists "lessons: public read"   on public.lessons;
drop policy if exists "lessons: guru write"    on public.lessons;
drop policy if exists "lessons: admin all"     on public.lessons;

-- All lessons are publicly readable (syllabus preview on course listing)
create policy "lessons: public read"
  on public.lessons for select
  using (true);

-- Only the owning guru can insert/update/delete lessons in their courses
create policy "lessons: guru write"
  on public.lessons for all
  using (
    public.my_guru_id() = (
      select guru_id from public.courses where id = course_id
    )
  );

-- Admins have full access
create policy "lessons: admin all"
  on public.lessons for all
  using (public.is_admin());


-- =============================================================================
-- 6. ENROLLMENTS
-- =============================================================================

drop policy if exists "enrollments: shishya own"    on public.enrollments;
drop policy if exists "enrollments: guru read"      on public.enrollments;
drop policy if exists "enrollments: admin all"      on public.enrollments;

-- Shishyas can see and manage their own enrollments
create policy "enrollments: shishya own"
  on public.enrollments for all
  using (public.my_shishya_id() = shishya_id);

-- Gurus can read enrollments in their courses (to see their student list)
create policy "enrollments: guru read"
  on public.enrollments for select
  using (
    exists (
      select 1
      from   public.courses       c
      join   public.guru_profiles gp on gp.id = c.guru_id
      where  c.id         = enrollments.course_id
        and  gp.user_id   = auth.uid()
    )
  );

-- Admins have full access
create policy "enrollments: admin all"
  on public.enrollments for all
  using (public.is_admin());


-- =============================================================================
-- 7. SESSIONS
-- =============================================================================

drop policy if exists "sessions: participants read"  on public.sessions;
drop policy if exists "sessions: guru write"         on public.sessions;
drop policy if exists "sessions: guru update"        on public.sessions;
drop policy if exists "sessions: admin all"          on public.sessions;

-- Both the guru and the enrolled shishya can read session records
create policy "sessions: participants read"
  on public.sessions for select
  using (
    -- Is the calling user the shishya in this enrollment?
    public.my_shishya_id() = (
      select shishya_id from public.enrollments where id = enrollment_id
    )
    or
    -- Is the calling user the guru whose course this enrollment belongs to?
    public.my_guru_id() = (
      select c.guru_id
      from   public.enrollments e
      join   public.courses     c on c.id = e.course_id
      where  e.id = enrollment_id
    )
  );

-- Gurus can schedule new sessions for their own course enrollments
create policy "sessions: guru write"
  on public.sessions for insert
  with check (
    public.my_guru_id() = (
      select c.guru_id
      from   public.enrollments e
      join   public.courses     c on c.id = e.course_id
      where  e.id = enrollment_id
    )
  );

-- Gurus can update session status (scheduled → completed / cancelled)
create policy "sessions: guru update"
  on public.sessions for update
  using (
    public.my_guru_id() = (
      select c.guru_id
      from   public.enrollments e
      join   public.courses     c on c.id = e.course_id
      where  e.id = enrollment_id
    )
  );

-- Admins have full access
create policy "sessions: admin all"
  on public.sessions for all
  using (public.is_admin());


-- =============================================================================
-- 8. SESSION_NOTES
-- =============================================================================

drop policy if exists "session_notes: guru all"      on public.session_notes;
drop policy if exists "session_notes: shishya read"  on public.session_notes;
drop policy if exists "session_notes: admin all"     on public.session_notes;

-- Gurus can create, read, and update their own notes
create policy "session_notes: guru all"
  on public.session_notes for all
  using (public.my_guru_id() = guru_id);

-- Enrolled shishyas can read notes written for their enrollment
create policy "session_notes: shishya read"
  on public.session_notes for select
  using (
    public.my_shishya_id() = (
      select shishya_id from public.enrollments where id = enrollment_id
    )
  );

-- Admins have full access
create policy "session_notes: admin all"
  on public.session_notes for all
  using (public.is_admin());


-- =============================================================================
-- 9. MESSAGES
-- =============================================================================

drop policy if exists "messages: participants all"  on public.messages;
drop policy if exists "messages: admin read"        on public.messages;

-- Only sender and receiver can read or write their messages
create policy "messages: participants all"
  on public.messages for all
  using (
    auth.uid() = sender_id
    or
    auth.uid() = receiver_id
  );

-- Admins can read all messages (moderation)
create policy "messages: admin read"
  on public.messages for select
  using (public.is_admin());


-- =============================================================================
-- 10. RATINGS
-- =============================================================================

drop policy if exists "ratings: public read"    on public.ratings;
drop policy if exists "ratings: shishya write"  on public.ratings;
drop policy if exists "ratings: admin all"      on public.ratings;

-- All ratings are publicly readable (shown on guru profile page)
create policy "ratings: public read"
  on public.ratings for select
  using (true);

-- Only the shishya who completed the course can write a rating
create policy "ratings: shishya write"
  on public.ratings for all
  using (public.my_shishya_id() = shishya_id);

-- Admins can remove abusive ratings
create policy "ratings: admin all"
  on public.ratings for all
  using (public.is_admin());


-- =============================================================================
-- 11. ARTICLES
-- =============================================================================

drop policy if exists "articles: public read"  on public.articles;
drop policy if exists "articles: admin all"    on public.articles;

-- All articles are publicly readable
create policy "articles: public read"
  on public.articles for select
  using (true);

-- Only admins can create, update, delete articles
create policy "articles: admin all"
  on public.articles for all
  using (public.is_admin());


-- =============================================================================
-- 12. WAITLIST
-- =============================================================================

drop policy if exists "waitlist: insert open"  on public.waitlist;
drop policy if exists "waitlist: admin all"    on public.waitlist;

-- Anyone can insert into the waitlist (unauthenticated landing page form)
create policy "waitlist: insert open"
  on public.waitlist for insert
  with check (true);

-- Only admins can read and manage the waitlist
create policy "waitlist: admin all"
  on public.waitlist for all
  using (public.is_admin());
