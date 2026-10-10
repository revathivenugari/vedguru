---
inclusion: manual
name: supabase-backend
description: Full Supabase backend spec for VedGuru — schema, RLS, auth wiring, API routes, and dashboard data replacement
---

# VedGuru — Supabase Backend Build Prompt

## Project Overview

VedGuru is a Next.js 16 / React 19 platform that connects **Gurus** (Vedic teachers) with **Shishyas** (students) for online Vedic learning. There is also an **Admin** role for platform management.

The entire frontend is complete with mock data. The goal of this build is to:

1. Replace all mock auth (`lib/mock-auth.ts`) with real Supabase Auth
2. Create the full database schema with RLS
3. Build all missing API routes
4. Replace hardcoded dashboard data with real Supabase queries
5. Add admin role and middleware route protection

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19
- **Backend**: Supabase (Auth + PostgreSQL + Realtime)
- **Client**: `@supabase/supabase-js` v2 — already installed
- **Supabase helpers**: `lib/supabase.ts` already has `getBrowserClient()`, `getServerClient()`, all auth functions, and full TypeScript types
- **Styling**: Tailwind CSS, custom CSS variables (no UI component library)
- **Forms**: react-hook-form
- **Animations**: framer-motion

---

## Environment Variables

File: `.env.local` (already has correct variable names, just needs real values)

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## Current File Structure (relevant files)

```
lib/
  supabase.ts          ← Real Supabase client + auth helpers + TypeScript types (NOT yet used by UI)
  auth-context.tsx     ← Auth React context (currently uses mock-auth — needs replacing)
  mock-auth.ts         ← Mock auth to be replaced (keep file, just stop using it)
  utils.ts

app/
  layout.tsx           ← Wraps app in AuthProvider
  page.tsx             ← Landing page
  auth/
    login/page.tsx     ← Uses mockSignIn — needs signInWithEmail
    register/page.tsx  ← Uses mockSignUp — needs signUpWithEmail
    forgot-password/page.tsx  ← Uses mockSendPasswordReset — needs sendPasswordReset
    reset-password/page.tsx   ← Uses mockUpdatePassword — needs updatePassword
    verify-email/page.tsx     ← Static, no changes needed
    callback/route.ts         ← OAuth callback, partially wired, needs profile check fix
  onboarding/
    guru/page.tsx      ← POSTs to /api/onboarding/guru (route doesn't exist yet)
    shishya/page.tsx   ← POSTs to /api/onboarding/shishya (route doesn't exist yet)
  dashboard/
    guru/
      page.tsx         ← All data from INITIAL_COURSES / INITIAL_STUDENTS — needs Supabase queries
      data.ts          ← Hardcoded seed data (replace with DB)
      types.ts         ← TypeScript types (keep as-is, aligned with DB schema)
      components/
        CourseCard.tsx
        CreateCourseModal.tsx
        StudentsTab.tsx
        SyllabusBuilder.tsx
    shishya/
      page.tsx         ← All data from data.ts — needs Supabase queries
      data.ts          ← Hardcoded seed data (replace with DB)
      components/
        MyCourseTab.tsx
        NotesTab.tsx
        BlogTab.tsx
        MessagesTab.tsx
  api/
    waitlist/route.ts  ← Already real Supabase (keep as-is)
    onboarding/
      guru/route.ts    ← MISSING — needs to be created
      shishya/route.ts ← MISSING — needs to be created

middleware.ts          ← MISSING — needs to be created for route protection
```

---

## Phase 1 — Database Schema

Run the following SQL in Supabase SQL Editor in a single execution.

```sql
-- ── 1. Profiles (1:1 with auth.users) ────────────────────────────────────
create table profiles (
  id                  uuid primary key references auth.users(id) on delete cascade,
  email               text not null,
  role                text not null check (role in ('guru', 'shishya', 'admin')),
  full_name           text,
  avatar_url          text,
  onboarding_complete boolean default false,
  is_suspended        boolean default false,
  created_at          timestamptz default now()
);

-- ── 2. Guru Extended Profile ──────────────────────────────────────────────
create table guru_profiles (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid unique not null references profiles(id) on delete cascade,
  display_name     text not null,
  location         text,
  bio              text,
  lineage          text,
  credentials      text,
  years_experience integer,
  hourly_rate      numeric(10,2),
  languages        text[]  default '{}',
  specializations  text[]  default '{}',
  available_days   text[]  default '{}',
  time_slots       text[]  default '{}',
  is_verified      boolean default false,
  is_active        boolean default true,
  created_at       timestamptz default now()
);

-- ── 3. Shishya Extended Profile ───────────────────────────────────────────
create table shishya_profiles (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid unique not null references profiles(id) on delete cascade,
  display_name        text not null,
  age                 integer,
  location            text,
  language_preference text,
  learning_goals      text[] default '{}',
  skill_level         text check (skill_level in ('beginner', 'some_exposure', 'practiced')),
  guru_preference     text check (guru_preference in ('any', 'senior', 'modern', 'same_region')),
  created_at          timestamptz default now()
);

-- ── 4. Courses ────────────────────────────────────────────────────────────
create table courses (
  id                uuid primary key default gen_random_uuid(),
  guru_id           uuid not null references guru_profiles(id) on delete cascade,
  title             text not null,
  description       text,
  level             text check (level in ('beginner', 'intermediate', 'advanced')),
  language          text,
  max_students      integer default 5,
  price_per_session numeric(10,2),
  total_sessions    integer,
  status            text default 'draft' check (status in ('draft', 'active', 'archived')),
  emoji             text default '🌅',
  enrolled_count    integer default 0,
  created_at        timestamptz default now()
);

-- ── 5. Lessons (Course Syllabus) ──────────────────────────────────────────
create table lessons (
  id          uuid primary key default gen_random_uuid(),
  course_id   uuid not null references courses(id) on delete cascade,
  number      integer not null,
  title       text not null,
  description text,
  duration    integer,  -- minutes
  type        text check (type in ('lecture', 'practice', 'assessment', 'qa')),
  created_at  timestamptz default now(),
  unique (course_id, number)
);

-- ── 6. Enrollments ────────────────────────────────────────────────────────
create table enrollments (
  id                 uuid primary key default gen_random_uuid(),
  shishya_id         uuid not null references shishya_profiles(id) on delete cascade,
  course_id          uuid not null references courses(id) on delete cascade,
  sessions_completed integer default 0,
  joined_at          timestamptz default now(),
  unique (shishya_id, course_id)
);

-- Auto-update enrolled_count on courses
create or replace function update_enrolled_count()
returns trigger language plpgsql as $$
begin
  if TG_OP = 'INSERT' then
    update courses set enrolled_count = enrolled_count + 1 where id = NEW.course_id;
  elsif TG_OP = 'DELETE' then
    update courses set enrolled_count = greatest(enrolled_count - 1, 0) where id = OLD.course_id;
  end if;
  return null;
end;
$$;

create trigger trg_enrolled_count
after insert or delete on enrollments
for each row execute function update_enrolled_count();

-- ── 7. Sessions (Individual class instances) ──────────────────────────────
create table sessions (
  id            uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references enrollments(id) on delete cascade,
  lesson_id     uuid references lessons(id),
  scheduled_at  timestamptz,
  completed_at  timestamptz,
  status        text default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled')),
  created_at    timestamptz default now()
);

-- Auto-increment sessions_completed on enrollment when session is marked complete
create or replace function update_sessions_completed()
returns trigger language plpgsql as $$
begin
  if NEW.status = 'completed' and OLD.status != 'completed' then
    update enrollments set sessions_completed = sessions_completed + 1
    where id = NEW.enrollment_id;
  end if;
  return NEW;
end;
$$;

create trigger trg_sessions_completed
after update on sessions
for each row execute function update_sessions_completed();

-- ── 8. Session Notes (Guru writes, Shishya reads) ─────────────────────────
create table session_notes (
  id            uuid primary key default gen_random_uuid(),
  session_id    uuid references sessions(id) on delete cascade,
  enrollment_id uuid references enrollments(id),
  lesson_id     uuid references lessons(id),
  guru_id       uuid not null references guru_profiles(id),
  content       text,
  highlights    text[] default '{}',
  homework      text,
  created_at    timestamptz default now()
);

-- ── 9. Messages ───────────────────────────────────────────────────────────
create table messages (
  id          uuid primary key default gen_random_uuid(),
  sender_id   uuid not null references profiles(id),
  receiver_id uuid not null references profiles(id),
  text        text not null,
  read_at     timestamptz,
  created_at  timestamptz default now()
);

-- ── 10. Ratings ───────────────────────────────────────────────────────────
create table ratings (
  id            uuid primary key default gen_random_uuid(),
  enrollment_id uuid unique references enrollments(id),
  guru_id       uuid not null references guru_profiles(id),
  shishya_id    uuid not null references shishya_profiles(id),
  score         integer check (score between 1 and 5),
  review        text,
  created_at    timestamptz default now()
);

-- ── 11. Articles (Blog content, managed by admin) ─────────────────────────
create table articles (
  id           uuid primary key default gen_random_uuid(),
  emoji        text,
  tag          text,
  tag_color    text,
  tag_bg       text,
  title        text not null,
  excerpt      text,
  read_time    text,
  content      text,
  published_at timestamptz default now(),
  created_at   timestamptz default now()
);

-- ── 12. Waitlist (already exists from API) ────────────────────────────────
create table if not exists waitlist (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null unique,
  phone      text,
  role       text not null default 'student',
  created_at timestamptz default now()
);
```

---

## Phase 2 — Auto-create Profile on Signup (Trigger)

Run in SQL Editor:

```sql
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, role, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'shishya'),
    coalesce(new.raw_user_meta_data->>'full_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
```

---

## Phase 3 — Row Level Security (RLS)

Run in SQL Editor:

```sql
-- Enable RLS
alter table profiles          enable row level security;
alter table guru_profiles     enable row level security;
alter table shishya_profiles  enable row level security;
alter table courses           enable row level security;
alter table lessons           enable row level security;
alter table enrollments       enable row level security;
alter table sessions          enable row level security;
alter table session_notes     enable row level security;
alter table messages          enable row level security;
alter table ratings           enable row level security;
alter table articles          enable row level security;
alter table waitlist          enable row level security;

-- ── profiles ────────────────────────────────────────────────────────────
create policy "profiles: public read"   on profiles for select using (true);
create policy "profiles: insert own"    on profiles for insert with check (auth.uid() = id);
create policy "profiles: update own"    on profiles for update using (auth.uid() = id);
create policy "profiles: admin full"    on profiles for all using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── guru_profiles ────────────────────────────────────────────────────────
create policy "guru_profiles: public read"  on guru_profiles for select using (true);
create policy "guru_profiles: insert own"   on guru_profiles for insert
  with check (auth.uid() = user_id);
create policy "guru_profiles: update own"   on guru_profiles for update
  using (auth.uid() = user_id);
create policy "guru_profiles: admin update" on guru_profiles for update using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── shishya_profiles ──────────────────────────────────────────────────────
create policy "shishya_profiles: own all"   on shishya_profiles for all
  using (auth.uid() = user_id);
create policy "shishya_profiles: guru read" on shishya_profiles for select using (
  exists (
    select 1 from enrollments e
    join courses c on c.id = e.course_id
    join guru_profiles gp on gp.id = c.guru_id
    where e.shishya_id = shishya_profiles.id and gp.user_id = auth.uid()
  )
);
create policy "shishya_profiles: admin read" on shishya_profiles for select using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── courses ──────────────────────────────────────────────────────────────
create policy "courses: active public read" on courses for select
  using (status = 'active'
    or auth.uid() = (select user_id from guru_profiles where id = guru_id)
    or exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );
create policy "courses: guru insert own"    on courses for insert
  with check (auth.uid() = (select user_id from guru_profiles where id = guru_id));
create policy "courses: guru update own"    on courses for update
  using (auth.uid() = (select user_id from guru_profiles where id = guru_id));
create policy "courses: admin full"         on courses for all using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── lessons ───────────────────────────────────────────────────────────────
create policy "lessons: public read" on lessons for select using (true);
create policy "lessons: guru write"  on lessons for all using (
  auth.uid() = (
    select gp.user_id from guru_profiles gp
    join courses c on c.guru_id = gp.id
    where c.id = course_id
  )
);
create policy "lessons: admin full" on lessons for all using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── enrollments ───────────────────────────────────────────────────────────
create policy "enrollments: shishya own"    on enrollments for all using (
  auth.uid() = (select user_id from shishya_profiles where id = shishya_id)
);
create policy "enrollments: guru read"      on enrollments for select using (
  exists (
    select 1 from courses c
    join guru_profiles gp on c.guru_id = gp.id
    where c.id = course_id and gp.user_id = auth.uid()
  )
);
create policy "enrollments: admin full"     on enrollments for all using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── sessions ──────────────────────────────────────────────────────────────
create policy "sessions: participants read" on sessions for select using (
  auth.uid() = (
    select sp.user_id from shishya_profiles sp
    join enrollments e on e.shishya_id = sp.id
    where e.id = enrollment_id
  )
  or auth.uid() = (
    select gp.user_id from guru_profiles gp
    join courses c on c.guru_id = gp.id
    join enrollments e on e.course_id = c.id
    where e.id = enrollment_id
  )
);
create policy "sessions: guru write"        on sessions for insert using (
  auth.uid() = (
    select gp.user_id from guru_profiles gp
    join courses c on c.guru_id = gp.id
    join enrollments e on e.course_id = c.id
    where e.id = enrollment_id
  )
);
create policy "sessions: guru update"       on sessions for update using (
  auth.uid() = (
    select gp.user_id from guru_profiles gp
    join courses c on c.guru_id = gp.id
    join enrollments e on e.course_id = c.id
    where e.id = enrollment_id
  )
);
create policy "sessions: admin full"        on sessions for all using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── session_notes ─────────────────────────────────────────────────────────
create policy "notes: guru write"   on session_notes for all
  using (auth.uid() = (select user_id from guru_profiles where id = guru_id));
create policy "notes: shishya read" on session_notes for select using (
  auth.uid() = (
    select sp.user_id from shishya_profiles sp
    join enrollments e on e.shishya_id = sp.id
    where e.id = enrollment_id
  )
);
create policy "notes: admin read"   on session_notes for select using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── messages ──────────────────────────────────────────────────────────────
create policy "messages: participants only" on messages for all
  using (auth.uid() = sender_id or auth.uid() = receiver_id);
create policy "messages: admin read"        on messages for select using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── ratings ───────────────────────────────────────────────────────────────
create policy "ratings: public read"  on ratings for select using (true);
create policy "ratings: shishya write" on ratings for all using (
  auth.uid() = (select sp.user_id from shishya_profiles sp where sp.id = shishya_id)
);

-- ── articles ──────────────────────────────────────────────────────────────
create policy "articles: public read"  on articles for select using (true);
create policy "articles: admin write"  on articles for all using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- ── waitlist ──────────────────────────────────────────────────────────────
create policy "waitlist: admin read" on waitlist for select using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);
```

---

## Phase 4 — Update `lib/auth-context.tsx`

Replace the entire file. Swap mock auth for real Supabase session listener.

```typescript
// lib/auth-context.tsx
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { getBrowserClient, getMyProfile, type Profile } from "./supabase";

type AuthState = {
  user: Profile | null;
  role: "guru" | "shishya" | "admin" | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthState>({
  user: null,
  role: null,
  loading: true,
  refreshProfile: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    const profile = await getMyProfile();
    setUser(profile);
  }, []);

  useEffect(() => {
    const supabase = getBrowserClient();

    // Initial load
    getMyProfile().then((p) => {
      setUser(p);
      setLoading(false);
    });

    // Listen to auth state changes (login, logout, token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const profile = await getMyProfile();
        setUser(profile);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        role: (user?.role as AuthState["role"]) ?? null,
        loading,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export { signOut } from "./supabase";
```

Also update `lib/supabase.ts` — add `admin` to `UserRole`:
```typescript
export type UserRole = "guru" | "shishya" | "admin";
```

---

## Phase 5 — Update Auth Pages

### `app/auth/login/page.tsx`

Replace import and `onSubmit`:
```typescript
// Remove:
import { mockSignIn } from "@/lib/mock-auth";

// Add:
import { signInWithEmail, getMyProfile } from "@/lib/supabase";

// Replace onSubmit:
const onSubmit = async ({ email, password }: LoginForm) => {
  setServerError("");
  const { data, error } = await signInWithEmail(email, password);
  if (error || !data.user) {
    setServerError(error?.message ?? "Sign in failed.");
    return;
  }
  await refreshProfile();
  const profile = await getMyProfile();
  if (!profile) { setServerError("Profile not found."); return; }
  const dest = next ?? (
    profile.role === "guru"    ? "/dashboard/guru" :
    profile.role === "admin"   ? "/dashboard/admin" :
    "/dashboard/shishya"
  );
  router.push(dest);
};
```

Remove the "Test Accounts" hint box from the JSX.

### `app/auth/register/page.tsx`

```typescript
// Remove:
import { mockSignUp, type UserRole } from "@/lib/mock-auth";

// Add:
import { signUpWithEmail, type UserRole } from "@/lib/supabase";

// Replace onSubmit:
const onSubmit = async ({ fullName, email, password }: RegisterForm) => {
  setServerError("");
  const { data, error } = await signUpWithEmail(email, password, role, fullName);
  if (error) { setServerError(error.message); return; }
  // If email confirmation is enabled, no session yet
  if (!data.session) {
    router.push("/auth/verify-email");
    return;
  }
  router.push(role === "guru" ? "/onboarding/guru" : "/onboarding/shishya");
};
```

### `app/auth/forgot-password/page.tsx`

```typescript
// Remove mockSendPasswordReset import
// Add:
import { sendPasswordReset } from "@/lib/supabase";

// Replace handler:
const onSubmit = async ({ email }: { email: string }) => {
  const { error } = await sendPasswordReset(email);
  if (error) { setServerError(error.message); return; }
  setSubmittedEmail(email);
};
```

### `app/auth/reset-password/page.tsx`

```typescript
// Remove mockUpdatePassword import
// Add:
import { updatePassword } from "@/lib/supabase";

// Replace handler:
const onSubmit = async ({ password }: { password: string }) => {
  const { error } = await updatePassword(password);
  if (error) { setServerError(error.message); return; }
  router.push("/auth/login?reset=success");
};
```

---

## Phase 6 — Update Onboarding Pages

Both pages currently call API routes with `fetch()` and pass no auth token. Update them to send the Supabase access token in the Authorization header.

### Pattern for both pages:

```typescript
// At the top of handleFinish (both guru and shishya onboarding pages):
import { getBrowserClient } from "@/lib/supabase";

const handleFinish = async () => {
  // ... validation ...
  setSaving(true);
  try {
    const supabase = getBrowserClient();
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;

    await fetch("/api/onboarding/guru", {   // or /api/onboarding/shishya
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ /* same payload as before */ }),
    });
  } catch { /* continue */ }
  router.push("/dashboard/guru");  // or /dashboard/shishya
};
```

---

## Phase 7 — Create Missing API Routes

### `app/api/onboarding/guru/route.ts`

```typescript
import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  const supabase = getServerClient();

  const authHeader = req.headers.get("authorization");
  const token = authHeader?.replace("Bearer ", "");
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { error } = await supabase.from("guru_profiles").upsert(
    {
      user_id:          user.id,
      display_name:     body.name,
      location:         body.location,
      bio:              body.bio,
      hourly_rate:      body.rate ?? null,
      lineage:          body.lineage,
      credentials:      body.credentials ?? null,
      years_experience: body.experience ?? null,
      specializations:  body.specializations ?? [],
      languages:        body.languages ?? [],
      available_days:   body.availability ?? [],
      time_slots:       body.timeSlots ?? [],
    },
    { onConflict: "user_id" }
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await supabase
    .from("profiles")
    .update({ onboarding_complete: true })
    .eq("id", user.id);

  return NextResponse.json({ success: true });
}
```

### `app/api/onboarding/shishya/route.ts`

```typescript
import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  const supabase = getServerClient();

  const authHeader = req.headers.get("authorization");
  const token = authHeader?.replace("Bearer ", "");
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { error } = await supabase.from("shishya_profiles").upsert(
    {
      user_id:             user.id,
      display_name:        body.name,
      age:                 body.age ?? null,
      location:            body.location,
      language_preference: body.language,
      learning_goals:      body.goals ?? [],
      skill_level:         body.level,
      guru_preference:     body.guruPreference,
    },
    { onConflict: "user_id" }
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await supabase
    .from("profiles")
    .update({ onboarding_complete: true })
    .eq("id", user.id);

  return NextResponse.json({ success: true });
}
```

---

## Phase 8 — Route Protection Middleware

Create `middleware.ts` at the project root:

```typescript
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Routes that require authentication
  const protectedPrefixes = [
    "/dashboard/guru",
    "/dashboard/shishya",
    "/dashboard/admin",
    "/onboarding/guru",
    "/onboarding/shishya",
  ];

  const isProtected = protectedPrefixes.some((p) => pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();

  // Get session from cookie
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const supabase = createClient(supabaseUrl, supabaseKey);

  const cookieHeader = req.headers.get("cookie") ?? "";
  // Extract the Supabase auth token from cookies
  // (Supabase v2 stores session in sb-<project_ref>-auth-token)
  const tokenMatch = cookieHeader.match(/sb-[^-]+-auth-token=([^;]+)/);
  const token = tokenMatch ? decodeURIComponent(tokenMatch[1]) : null;

  let role: string | null = null;

  if (token) {
    try {
      const parsed = JSON.parse(token);
      const accessToken = Array.isArray(parsed) ? parsed[0] : parsed?.access_token;
      if (accessToken) {
        const { data: { user } } = await supabase.auth.getUser(accessToken);
        role = user?.user_metadata?.role ?? null;
      }
    } catch { /* unauthenticated */ }
  }

  if (!role) {
    const loginUrl = new URL("/auth/login", req.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based route guards
  if (pathname.startsWith("/dashboard/guru") && role !== "guru") {
    return NextResponse.redirect(new URL(`/dashboard/${role}`, req.url));
  }
  if (pathname.startsWith("/dashboard/shishya") && role !== "shishya") {
    return NextResponse.redirect(new URL(`/dashboard/${role}`, req.url));
  }
  if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/onboarding/:path*",
  ],
};
```

---

## Phase 9 — Guru Dashboard Data Queries

Replace `INITIAL_COURSES` and `INITIAL_STUDENTS` with Supabase queries in `app/dashboard/guru/page.tsx`.

### Fetch guru's courses with lessons:

```typescript
// Add to guru page (server component or useEffect)
import { getBrowserClient } from "@/lib/supabase";

async function loadGuruData(guruProfileId: string) {
  const supabase = getBrowserClient();

  const { data: courses } = await supabase
    .from("courses")
    .select(`
      id, title, description, level, language, max_students,
      price_per_session, total_sessions, status, emoji,
      enrolled_count, created_at,
      lessons ( id, number, title, description, duration, type )
    `)
    .eq("guru_id", guruProfileId)
    .order("created_at", { ascending: false });

  const { data: students } = await supabase
    .from("enrollments")
    .select(`
      id, sessions_completed, joined_at,
      shishya_profiles ( id, display_name, location, user_id,
        profiles ( email )
      ),
      courses ( id, title, total_sessions, level ),
      sessions (
        id, scheduled_at, status,
        lessons ( title )
      )
    `)
    .eq("courses.guru_id", guruProfileId)
    .order("joined_at", { ascending: false });

  return { courses, students };
}
```

### Create course API route `app/api/courses/route.ts`:

```typescript
import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  const supabase = getServerClient();
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const { data: { user } } = await supabase.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: guruProfile } = await supabase
    .from("guru_profiles").select("id").eq("user_id", user.id).single();
  if (!guruProfile) return NextResponse.json({ error: "Not a guru" }, { status: 403 });

  const body = await req.json();
  const { syllabus, ...courseData } = body;

  const { data: course, error } = await supabase
    .from("courses")
    .insert({ ...courseData, guru_id: guruProfile.id })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Insert lessons if provided
  if (syllabus?.length) {
    await supabase.from("lessons").insert(
      syllabus.map((l: { title: string; description: string; duration: number; type: string }, i: number) => ({
        course_id: course.id,
        number: i + 1,
        title: l.title,
        description: l.description,
        duration: l.duration,
        type: l.type,
      }))
    );
  }

  return NextResponse.json({ course });
}
```

---

## Phase 10 — Shishya Dashboard Data Queries

```typescript
async function loadShishyaData(shishyaProfileId: string) {
  const supabase = getBrowserClient();

  // Get active enrollment with full course + lesson data
  const { data: enrollment } = await supabase
    .from("enrollments")
    .select(`
      id, sessions_completed, joined_at,
      courses (
        id, title, emoji, total_sessions, language, level,
        lessons ( id, number, title, description, duration, type )
      ),
      sessions (
        id, status, scheduled_at, completed_at, lesson_id
      )
    `)
    .eq("shishya_id", shishyaProfileId)
    .order("joined_at", { ascending: false })
    .limit(1)
    .single();

  // Get session notes for this shishya
  const { data: notes } = await supabase
    .from("session_notes")
    .select(`
      id, content, highlights, homework, created_at,
      lessons ( title ),
      guru_profiles ( display_name )
    `)
    .eq("enrollment_id", enrollment?.id)
    .order("created_at", { ascending: false });

  // Get messages (threads = unique conversation partners)
  const { data: messages } = await supabase
    .from("messages")
    .select(`
      id, text, created_at, read_at,
      sender:profiles!sender_id ( id, full_name, role ),
      receiver:profiles!receiver_id ( id, full_name, role )
    `)
    .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
    .order("created_at", { ascending: false });

  // Get articles
  const { data: articles } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false });

  return { enrollment, notes, messages, articles };
}
```

---

## Phase 11 — Sessions & Class Tracking API

### `app/api/sessions/route.ts` (schedule a session):

```typescript
import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  const supabase = getServerClient();
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const { data: { user } } = await supabase.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { enrollmentId, lessonId, scheduledAt } = await req.json();

  const { data, error } = await supabase
    .from("sessions")
    .insert({
      enrollment_id: enrollmentId,
      lesson_id: lessonId,
      scheduled_at: scheduledAt,
      status: "scheduled",
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ session: data });
}

export async function PATCH(req: Request) {
  // Mark session as completed
  const supabase = getServerClient();
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const { data: { user } } = await supabase.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { sessionId, status } = await req.json();
  const { data, error } = await supabase
    .from("sessions")
    .update({ status, completed_at: status === "completed" ? new Date().toISOString() : null })
    .eq("id", sessionId)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ session: data });
}
```

### `app/api/sessions/notes/route.ts` (guru writes notes):

```typescript
import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  const supabase = getServerClient();
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const { data: { user } } = await supabase.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: guruProfile } = await supabase
    .from("guru_profiles").select("id").eq("user_id", user.id).single();
  if (!guruProfile) return NextResponse.json({ error: "Not a guru" }, { status: 403 });

  const { sessionId, enrollmentId, lessonId, content, highlights, homework } = await req.json();

  const { data, error } = await supabase
    .from("session_notes")
    .insert({
      session_id:    sessionId,
      enrollment_id: enrollmentId,
      lesson_id:     lessonId,
      guru_id:       guruProfile.id,
      content,
      highlights,
      homework,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ note: data });
}
```

---

## Phase 12 — Admin Dashboard

Create `app/dashboard/admin/page.tsx` with four tabs:

### Users Tab
```typescript
const { data: users } = await supabase.from("profiles").select(`
  id, email, role, full_name, onboarding_complete, is_suspended, created_at
`).order("created_at", { ascending: false });
```

### Guru Verifications Tab
```typescript
const { data: pendingGurus } = await supabase
  .from("guru_profiles")
  .select("*, profiles(email, full_name)")
  .eq("is_verified", false)
  .eq("is_active", true);

// Verify a guru:
await supabase.from("guru_profiles")
  .update({ is_verified: true })
  .eq("id", guruProfileId);
```

### Sessions Overview Tab
```typescript
const { data: allSessions } = await supabase
  .from("sessions")
  .select(`
    id, status, scheduled_at, completed_at,
    enrollments (
      courses ( title, guru_profiles ( display_name ) ),
      shishya_profiles ( display_name )
    ),
    lessons ( title )
  `)
  .order("scheduled_at", { ascending: false });
```

### Waitlist Tab
```typescript
const { data: waitlist } = await supabase
  .from("waitlist")
  .select("*")
  .order("created_at", { ascending: false });
```

### Admin API route: `app/api/admin/verify-guru/route.ts`
```typescript
import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  const supabase = getServerClient();
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const { data: { user } } = await supabase.auth.getUser(token);

  // Verify caller is admin
  const { data: profile } = await supabase
    .from("profiles").select("role").eq("id", user?.id ?? "").single();
  if (profile?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { guruProfileId, action } = await req.json(); // action: 'verify' | 'suspend'
  await supabase.from("guru_profiles")
    .update({ is_verified: action === "verify" })
    .eq("id", guruProfileId);

  return NextResponse.json({ success: true });
}
```

---

## Data Shape Mapping — Mock → DB

| Mock field | DB table.column |
|---|---|
| `Course.id` | `courses.id` |
| `Course.enrolledCount` | `courses.enrolled_count` (auto via trigger) |
| `Course.syllabus[]` | `lessons` table (join by `course_id`) |
| `Student.enrolledCourse` | `enrollments.course_id` |
| `Student.sessionsCompleted` | `enrollments.sessions_completed` (auto via trigger) |
| `Student.nextSession` | `sessions.scheduled_at` where `status = 'scheduled'` |
| `Student.rating` | `ratings.score` |
| `SessionNote.guruName` | `guru_profiles.display_name` |
| `SessionNote.lessonTitle` | `lessons.title` |
| `Thread.messages[]` | `messages` table filtered by sender/receiver pair |
| `ENROLLED_COURSE` | `enrollments` joined with `courses` |
| `SYLLABUS` | `lessons` with computed `status` field (based on `sessions`) |

---

## TypeScript Types Update

After wiring, update `app/dashboard/guru/types.ts` to align with DB:

```typescript
// Add database ID types (UUIDs from Supabase)
export type Course = {
  id: string;              // uuid
  guru_id: string;         // uuid ref to guru_profiles
  title: string;
  description: string;
  level: CourseLevel;
  language: string;
  max_students: number;    // snake_case from DB
  price_per_session: number;
  total_sessions: number;
  status: CourseStatus;
  emoji: string;
  enrolled_count: number;
  created_at: string;
  lessons?: Lesson[];      // nested from Supabase select
};
```

---

## Supabase Dashboard Configuration Checklist

1. **Authentication → Providers → Email** — Enable "Confirm email" (recommended for production)
2. **Authentication → URL Configuration** — Set Site URL to your production URL; add `http://localhost:3000` to Redirect URLs
3. **Authentication → Providers → Google** (optional) — Add Google OAuth credentials
4. **Database → Realtime** — Enable Realtime for `messages` table (for live chat)
5. **Storage** (future) — Create a `avatars` bucket for profile photos
6. **Edge Functions** (future) — For sending email notifications on session scheduling

---

## Build Order (Recommended)

1. ✅ Run Phase 1 SQL (schema)
2. ✅ Run Phase 2 SQL (trigger)
3. ✅ Run Phase 3 SQL (RLS)
4. ✅ Fill `.env.local` with real Supabase keys
5. 🔧 Phase 4 — Update `lib/auth-context.tsx`
6. 🔧 Phase 5 — Update all 4 auth pages
7. 🔧 Phase 6 — Update onboarding pages to send auth token
8. 🔧 Phase 7 — Create `/api/onboarding/guru` and `/api/onboarding/shishya`
9. 🔧 Phase 8 — Create `middleware.ts`
10. 🔧 Phase 9 — Replace guru dashboard mock data
11. 🔧 Phase 10 — Replace shishya dashboard mock data
12. 🔧 Phase 11 — Add session scheduling + notes API routes
13. 🔧 Phase 12 — Build admin dashboard + admin API routes

---

## Notes for AI Agent

- Never modify `lib/mock-auth.ts` — leave it in place, just stop importing from it
- `lib/supabase.ts` already has correct TypeScript types — use them, don't redefine
- All Supabase selects use `snake_case` columns; map to camelCase at the component level if needed or update types
- The `getServerClient()` uses `SUPABASE_SERVICE_ROLE_KEY` — only use in API routes (server-side), never in Client Components
- The `getBrowserClient()` uses the anon key — safe for Client Components
- Always verify user identity with `supabase.auth.getUser(token)` in API routes — never trust `getSession()` on the server
- For Realtime messages, use `supabase.channel()` subscription in the MessagesTab component
- The `enrolled_count` and `sessions_completed` fields are maintained by DB triggers — never update them manually from the app
