-- =============================================================================
-- VedGuru — Database Triggers & Functions
-- Migration: 002_triggers.sql
-- Run AFTER 001_initial_schema.sql
-- =============================================================================

-- -----------------------------------------------------------------------------
-- TRIGGER 1: handle_new_user
--
-- Fires automatically when a new user signs up via Supabase Auth
-- (email/password or Google OAuth). Creates a matching row in public.profiles.
--
-- The role and full_name come from user_metadata set during signUpWithEmail()
-- in lib/supabase.ts:
--   supabase.auth.signUp({ options: { data: { role, full_name } } })
-- -----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, role, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'shishya'),
    coalesce(new.raw_user_meta_data->>'full_name', '')
  )
  on conflict (id) do nothing;   -- safe to re-fire (e.g. Google OAuth re-login)
  return new;
end;
$$;

-- Drop before recreate (idempotent)
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

comment on function public.handle_new_user() is
  'Auto-creates a profiles row when a new auth.users row is inserted (signup).';


-- -----------------------------------------------------------------------------
-- TRIGGER 2: update_enrolled_count
--
-- Keeps courses.enrolled_count accurate when enrollments are inserted/deleted.
-- Never update enrolled_count manually from the app — this trigger owns it.
-- -----------------------------------------------------------------------------
create or replace function public.update_enrolled_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if TG_OP = 'INSERT' then
    update public.courses
    set enrolled_count = enrolled_count + 1
    where id = NEW.course_id;

  elsif TG_OP = 'DELETE' then
    update public.courses
    set enrolled_count = greatest(enrolled_count - 1, 0)  -- never go below 0
    where id = OLD.course_id;
  end if;

  return null;  -- AFTER trigger, return value is ignored
end;
$$;

drop trigger if exists trg_enrolled_count on public.enrollments;

create trigger trg_enrolled_count
  after insert or delete on public.enrollments
  for each row
  execute function public.update_enrolled_count();

comment on function public.update_enrolled_count() is
  'Keeps courses.enrolled_count in sync when enrollments are added or removed.';


-- -----------------------------------------------------------------------------
-- TRIGGER 3: update_sessions_completed
--
-- When a session's status changes to 'completed', increments
-- enrollments.sessions_completed for that enrollment.
--
-- Also handles rollback: if status changes FROM 'completed' to something else,
-- decrements the counter (e.g. admin undoes a completion by mistake).
-- -----------------------------------------------------------------------------
create or replace function public.update_sessions_completed()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Session marked as completed → increment counter
  if NEW.status = 'completed' and (OLD.status is distinct from 'completed') then
    update public.enrollments
    set sessions_completed = sessions_completed + 1
    where id = NEW.enrollment_id;

  -- Session un-completed (reverted) → decrement counter
  elsif OLD.status = 'completed' and (NEW.status is distinct from 'completed') then
    update public.enrollments
    set sessions_completed = greatest(sessions_completed - 1, 0)
    where id = NEW.enrollment_id;
  end if;

  return NEW;
end;
$$;

drop trigger if exists trg_sessions_completed on public.sessions;

create trigger trg_sessions_completed
  after update of status on public.sessions
  for each row
  execute function public.update_sessions_completed();

comment on function public.update_sessions_completed() is
  'Keeps enrollments.sessions_completed in sync when a session is completed or reverted.';


-- -----------------------------------------------------------------------------
-- TRIGGER 4: set_session_completed_at
--
-- Automatically sets completed_at timestamp when status becomes 'completed',
-- and clears it when status is reverted. Avoids needing the app to set this.
-- -----------------------------------------------------------------------------
create or replace function public.set_session_completed_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if NEW.status = 'completed' and OLD.status != 'completed' then
    NEW.completed_at := now();
  elsif NEW.status != 'completed' and OLD.status = 'completed' then
    NEW.completed_at := null;
  end if;
  return NEW;
end;
$$;

drop trigger if exists trg_session_completed_at on public.sessions;

create trigger trg_session_completed_at
  before update of status on public.sessions
  for each row
  execute function public.set_session_completed_at();

comment on function public.set_session_completed_at() is
  'Auto-sets sessions.completed_at when a session status changes to/from completed.';


-- -----------------------------------------------------------------------------
-- TRIGGER 5: prevent_over_enrollment
--
-- Blocks a new enrollment if the course has already reached max_students.
-- Raises a user-friendly error that the API can surface to the frontend.
-- -----------------------------------------------------------------------------
create or replace function public.prevent_over_enrollment()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_max      integer;
  v_enrolled integer;
begin
  select max_students, enrolled_count
  into   v_max, v_enrolled
  from   public.courses
  where  id = NEW.course_id;

  if v_enrolled >= v_max then
    raise exception 'Course is full (% / % students)', v_enrolled, v_max
      using errcode = 'P0001';
  end if;

  return NEW;
end;
$$;

drop trigger if exists trg_prevent_over_enrollment on public.enrollments;

create trigger trg_prevent_over_enrollment
  before insert on public.enrollments
  for each row
  execute function public.prevent_over_enrollment();

comment on function public.prevent_over_enrollment() is
  'Raises an error if a new enrollment would exceed courses.max_students.';


-- -----------------------------------------------------------------------------
-- TRIGGER 6: sync_profile_email
--
-- Keeps profiles.email in sync if the user changes their email via Supabase Auth.
-- Fires on UPDATE of auth.users.
-- -----------------------------------------------------------------------------
create or replace function public.sync_profile_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if NEW.email is distinct from OLD.email then
    update public.profiles
    set email = NEW.email
    where id = NEW.id;
  end if;
  return NEW;
end;
$$;

drop trigger if exists on_auth_user_updated on auth.users;

create trigger on_auth_user_updated
  after update of email on auth.users
  for each row
  execute function public.sync_profile_email();

comment on function public.sync_profile_email() is
  'Keeps profiles.email in sync when the user updates their auth email.';
