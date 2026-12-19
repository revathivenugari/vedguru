# VedGuru Supabase Authentication Setup

## 1. Configure local environment

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: publishable/anon key (never a service-role key)
- `NEXT_PUBLIC_SITE_URL`: local or deployed site origin

Do not commit `.env.local`. Never expose `SUPABASE_SERVICE_ROLE_KEY` in browser code.

## 2. Apply database migrations

In the Supabase SQL Editor, run the files in this order:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_triggers.sql`
3. `supabase/migrations/003_rls_policies.sql`
4. `supabase/migrations/004_seed_data.sql`
5. `supabase/migrations/005_auth_security.sql`
6. `supabase/migrations/006_shishya_approval.sql`

Migration 005 is important: it removes public reads of private profile rows, prevents users from changing their own role, validates new account roles, and adds a protected onboarding-completion function.

## 3. Configure Supabase Auth URLs

In Supabase Dashboard → Authentication → URL Configuration:

- Set Site URL to your deployed site origin.
- Add `http://localhost:3000/auth/callback` to Redirect URLs for local development.
- Add `https://YOUR_DOMAIN/auth/callback` for production.
- Set the email confirmation template link to use Supabase's confirmation URL so it returns to the configured callback.

For password recovery, the application redirects through `/auth/callback?next=/auth/reset-password`.

## 4. Optional Google sign-in

In Supabase Dashboard → Authentication → Providers → Google:

- Enable Google.
- Add the Supabase callback URL shown in the provider settings to your Google OAuth client's authorised redirect URIs.
- Add your site origin to the allowed redirect URLs.

The current login screen's Google option creates/uses a Shishya account by default. Guru registration is available through the email/password registration flow.

## 5. Verify the flow

1. Register a Shishya with an email address you can access.
2. Confirm the email and verify that the browser returns to Shishya onboarding.
3. Complete onboarding and confirm a row exists in `shishya_profiles`.
4. Confirm the dashboard loads after onboarding.
5. Sign out, sign in again, and confirm the session persists after refresh.
6. Repeat with a Guru account and verify `guru_profiles`.
7. Test forgot-password and reset-password links.
8. Try opening the other role's dashboard directly; it should redirect to the correct role's route.

## Important notes

- Existing mock demo accounts are no longer valid. Create real Supabase users.
- The app must be deployed with the same environment variables configured in the hosting platform.
- Do not use the Supabase service-role key for browser requests.
- Run `npm ci`, `npm run lint`, and `npm run build` locally before merging. These checks have not been run by this GitHub-only change workflow.


## 6. Shishya application approval

After migration 006 is applied:

- Shishyas submit their Upanayanam status, private proof file (when applicable), Gotram, Veda, student phone, parent/guardian details and optional referral code.
- Proof files are stored in the private `upanayanam-proofs` Storage bucket (JPG, PNG or PDF, max 5 MB).
- New applications start with `application_status = 'pending'`.
- Pending and rejected students do not see learning/course tabs. Approved students can access the existing Shishya dashboard.
- Admin reviews applications at `/dashboard/admin`.

### Create the first administrator

1. Register a normal account using the email address that should administer VedGuru.
2. Confirm that account's email.
3. In Supabase SQL Editor, run the following after replacing the email:

```sql
update public.profiles
set role = 'admin',
    onboarding_complete = true
where lower(email) = lower('admin@example.com');
```

4. Sign out and sign in again with that account.
5. Open `/dashboard/admin`.

Do not expose an admin signup option in the public registration form. Only promote trusted accounts manually from the Supabase SQL Editor.
