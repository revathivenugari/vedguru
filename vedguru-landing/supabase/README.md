# VedGuru — Supabase Database

This folder contains all SQL migrations for the VedGuru backend.
Run them in order inside the **Supabase SQL Editor**.

---

## Folder Structure

```
supabase/
  migrations/
    001_initial_schema.sql   ← All 12 tables
    002_triggers.sql         ← 6 database triggers (auto-profile, counters, guards)
    003_rls_policies.sql     ← Row Level Security for all 3 roles
    004_seed_data.sql        ← Articles + test guru/shishya data
  README.md                  ← This file
```

---

## Prerequisites

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Go to **Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_URL`
   - `anon / public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`
3. Paste all four values into `.env.local` at the project root

---

## How to Run Migrations

Go to your Supabase project → **SQL Editor** → **New Query**.
Copy and paste each file in the order below, then click **Run**.

### Step 1 — Schema

Paste and run `001_initial_schema.sql`.

Creates these tables:
| Table | Purpose |
|---|---|
| `profiles` | One row per user, linked to `auth.users` |
| `guru_profiles` | Extended profile for Gurus |
| `shishya_profiles` | Extended profile for Shishyas |
| `courses` | Courses created by Gurus |
| `lessons` | Syllabus lessons per course |
| `enrollments` | Links a Shishya to a Course |
| `sessions` | Individual class instances |
| `session_notes` | Guru's post-session notes |
| `messages` | Direct messages between users |
| `ratings` | Shishya rates a Guru after course |
| `articles` | Blog articles managed by Admin |
| `waitlist` | Landing page sign-ups |

---

### Step 2 — Triggers

Paste and run `002_triggers.sql`.

Creates these automatic behaviors:
| Trigger | What it does |
|---|---|
| `on_auth_user_created` | Creates a `profiles` row on every new signup |
| `trg_enrolled_count` | Keeps `courses.enrolled_count` accurate |
| `trg_sessions_completed` | Increments `enrollments.sessions_completed` when a session is marked complete |
| `trg_session_completed_at` | Auto-sets `sessions.completed_at` timestamp |
| `trg_prevent_over_enrollment` | Blocks enrollment when `max_students` is reached |
| `on_auth_user_updated` | Syncs `profiles.email` when user changes their auth email |

---

### Step 3 — RLS Policies

Paste and run `003_rls_policies.sql`.

Enables Row Level Security on all tables and creates access policies:

| Role | What they can access |
|---|---|
| **admin** | Full read/write on every table |
| **guru** | Own courses, lessons, sessions, notes; read enrolled shishya profiles |
| **shishya** | Own enrollment, notes for their course, own messages, public courses/articles |
| **public** | Active courses, guru profiles, articles, waitlist (insert only) |

Also creates 3 helper SQL functions used inside policies:
- `is_admin()` — returns true if caller has role = admin
- `my_guru_id()` — returns the guru_profiles.id for the caller
- `my_shishya_id()` — returns the shishya_profiles.id for the caller

---

### Step 4 — Seed Data

> **Before running this step**, create the two test users manually:
>
> 1. Go to **Authentication → Users → Add User**
> 2. Create `guru@vedguru.test` with password `Guru@1234`
> 3. Copy the UUID Supabase assigns → replace `aaaaaaaa-0000-0000-0000-000000000001` in the file
> 4. Create `shishya@vedguru.test` with password `Shishya@1234`
> 5. Copy the UUID → replace `bbbbbbbb-0000-0000-0000-000000000001` in the file

Then paste and run `004_seed_data.sql`.

Seeds:
- **4 blog articles** — Sandhyavandanam timing, Svaras, Home Puja setup, Gayatri word-by-word
- **Guru profile** — Pandit Venkatesh Rao (verified, Tirupati)
- **3 courses** — Sandhyavandanam Basics (12 lessons), Gayatri Mastery (8 lessons), Daily Home Puja (2 lessons, draft)
- **Shishya profile** — Arjun Sharma (Bengaluru, beginner)
- **1 enrollment** — Arjun in Sandhyavandanam Basics, 5 sessions completed
- **6 sessions** — 5 completed with timestamps, 1 upcoming
- **5 session notes** — detailed guru feedback for each completed lesson
- **3 messages** — seed conversation between guru and shishya

> For production: run only Step 1–3. Skip Step 4 or run only the articles block.

---

## Supabase Dashboard Configuration

After running all migrations, configure these settings:

### Authentication → URL Configuration
| Field | Value |
|---|---|
| Site URL | `http://localhost:3000` (dev) or your production URL |
| Redirect URLs | `http://localhost:3000/**` and `https://yourdomain.com/**` |

### Authentication → Email
- **Confirm email** — Enable for production. For local dev, you can disable it to skip the verify-email step.

### Authentication → Providers → Google (optional)
- Add Google OAuth Client ID and Secret from [console.cloud.google.com](https://console.cloud.google.com)
- Redirect URI for Google: `https://<your-project>.supabase.co/auth/v1/callback`

### Database → Realtime (for live chat)
- Go to **Database → Replication**
- Enable Realtime for the `messages` table

---

## Creating an Admin User

Admin users cannot self-register (there is no "admin" option in the UI by design).
Create them directly in the database after signup:

```sql
-- After the user signs up normally, update their role:
update public.profiles
set role = 'admin'
where email = 'admin@vedguru.com';
```

Or do it from **Table Editor → profiles → Edit row**.

---

## Re-running Migrations (Idempotency)

All migration files are safe to re-run:
- Tables use `create table if not exists`
- Triggers use `drop trigger if exists` before `create trigger`
- Policies use `drop policy if exists` before `create policy`
- Seed inserts use `on conflict (id) do nothing`

---

## Database Schema Diagram

```
auth.users (Supabase managed)
    │
    ▼
profiles  ──────────────┬──────────────────────────────────────────┐
    │                   │                                          │
    ▼                   ▼                                          │
guru_profiles      shishya_profiles                               │
    │                   │                                          │
    ▼                   ▼                                          │
courses ◄──────── enrollments                                  messages
    │                   │                                    (sender/receiver
    ▼                   ▼                                      → profiles)
lessons            sessions
                        │
                        ▼
                  session_notes ◄── guru_profiles
                        
courses ◄── ratings ──► shishya_profiles
articles  (managed by admin)
waitlist  (landing page, no auth required)
```

---

## Useful SQL Queries for Testing

```sql
-- Check all tables exist
select table_name from information_schema.tables
where table_schema = 'public' order by table_name;

-- Check all triggers
select trigger_name, event_object_table, action_timing, event_manipulation
from information_schema.triggers
where trigger_schema = 'public';

-- Check all RLS policies
select tablename, policyname, cmd, qual
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- Check seed articles loaded
select id, title, tag from public.articles;

-- Check enrolled_count trigger is working
-- (insert an enrollment and verify the course count increments)
select id, title, enrolled_count from public.courses;
```
