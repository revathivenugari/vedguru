-- Shishya application and admin approval workflow.
-- Run after 005_auth_security.sql.

alter table public.shishya_profiles
  add column if not exists student_phone text,
  add column if not exists upanayanam_conducted boolean not null default false,
  add column if not exists upanayanam_date date,
  add column if not exists upanayanam_proof_path text,
  add column if not exists gotram text,
  add column if not exists veda_followed text,
  add column if not exists parent_name text,
  add column if not exists parent_relationship text,
  add column if not exists parent_phone text,
  add column if not exists referral_code text,
  add column if not exists application_status text not null default 'pending',
  add column if not exists admin_review_note text,
  add column if not exists reviewed_at timestamptz,
  add column if not exists reviewed_by uuid references public.profiles(id) on delete set null;

alter table public.shishya_profiles
  drop constraint if exists shishya_profiles_application_status_check;
alter table public.shishya_profiles
  add constraint shishya_profiles_application_status_check
  check (application_status in ('pending', 'approved', 'rejected'));

create index if not exists idx_shishya_profiles_application_status
  on public.shishya_profiles(application_status, created_at desc);

-- Private proof storage. Objects are stored under <auth-user-id>/<generated-file-name>.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'upanayanam-proofs',
  'upanayanam-proofs',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'application/pdf'];

drop policy if exists "Shishya uploads own upanayanam proof" on storage.objects;
create policy "Shishya uploads own upanayanam proof"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'upanayanam-proofs'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Shishya reads own upanayanam proof" on storage.objects;
create policy "Shishya reads own upanayanam proof"
on storage.objects for select to authenticated
using (
  bucket_id = 'upanayanam-proofs'
  and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.is_admin()
  )
);

-- Students may read their own application and submit/edit its details while pending.
drop policy if exists "shishya_profiles: own all" on public.shishya_profiles;
drop policy if exists "shishya_profiles: own read" on public.shishya_profiles;
drop policy if exists "shishya_profiles: admin all" on public.shishya_profiles;

create policy "shishya_profiles: own read"
on public.shishya_profiles for select to authenticated
using (user_id = auth.uid() or public.is_admin());

create policy "shishya_profiles: own insert pending"
on public.shishya_profiles for insert to authenticated
with check (user_id = auth.uid() and application_status = 'pending');

create policy "shishya_profiles: own update while pending"
on public.shishya_profiles for update to authenticated
using (user_id = auth.uid() and application_status = 'pending')
with check (user_id = auth.uid() and application_status = 'pending');

create policy "shishya_profiles: admin all"
on public.shishya_profiles for all to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Prevent students from writing review state. Admin review is performed through a
-- SECURITY DEFINER RPC that checks the caller's admin role.
revoke insert, update on public.shishya_profiles from authenticated;
grant select on public.shishya_profiles to authenticated;
grant insert (
  user_id, display_name, age, location, language_preference,
  learning_goals, skill_level, guru_preference, student_phone,
  upanayanam_conducted, upanayanam_date, upanayanam_proof_path,
  gotram, veda_followed, parent_name, parent_relationship,
  parent_phone, referral_code
) on public.shishya_profiles to authenticated;
grant update (
  user_id, display_name, age, location, language_preference,
  learning_goals, skill_level, guru_preference, student_phone,
  upanayanam_conducted, upanayanam_date, upanayanam_proof_path,
  gotram, veda_followed, parent_name, parent_relationship,
  parent_phone, referral_code
) on public.shishya_profiles to authenticated;

create or replace function public.review_shishya_application(
  application_id uuid,
  decision text,
  review_note text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Only administrators can review applications';
  end if;

  if decision not in ('approved', 'rejected') then
    raise exception 'Invalid application decision';
  end if;

  update public.shishya_profiles
  set application_status = decision,
      admin_review_note = nullif(trim(review_note), ''),
      reviewed_at = now(),
      reviewed_by = auth.uid()
  where id = application_id;

  if not found then
    raise exception 'Application not found';
  end if;
end;
$$;

revoke all on function public.review_shishya_application(uuid, text, text) from public, anon;
grant execute on function public.review_shishya_application(uuid, text, text) to authenticated;
