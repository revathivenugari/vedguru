-- Run after migrations 001-004 in the Supabase SQL editor.
-- Role values from user_metadata are untrusted: only Guru and Shishya are allowed.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare requested_role text;
begin
  requested_role := new.raw_user_meta_data->>'role';
  if requested_role is null or requested_role not in ('guru', 'shishya') then requested_role := 'shishya'; end if;
  insert into public.profiles (id, email, role, full_name)
  values (new.id, new.email, requested_role, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Profiles contain private email and moderation fields; never expose every row publicly.
drop policy if exists "profiles: public read" on public.profiles;
drop policy if exists "profiles: update own" on public.profiles;
drop policy if exists "profiles: insert own" on public.profiles;
drop policy if exists "profiles: admin all" on public.profiles;

create policy "profiles: read own" on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());

create policy "profiles: update own safe fields" on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid() and role in ('guru', 'shishya') and is_suspended = false);

create policy "profiles: admin all" on public.profiles for all to authenticated
using (public.is_admin()) with check (public.is_admin());

-- A normal user may edit only display fields and onboarding status, never role/email/suspension.
revoke update on public.profiles from authenticated;
grant update (full_name, avatar_url) on public.profiles to authenticated;

-- Only the authenticated onboarding API can mark a user's setup complete.
create or replace function public.complete_my_onboarding()
returns void language plpgsql security definer set search_path = public as $$1begin
  update public.profiles
  set onboarding_complete = true
  where id = auth.uid() and role in ('guru', 'shishya') and is_suspended = false;
  if not found then raise exception 'Profile not found or unavailable'; end if;
end;
$$2
revoke all on function public.complete_my_onboarding() from public, anon;
grant execute on function public.complete_my_onboarding() to authenticated;
