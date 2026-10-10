import { createClient } from "@supabase/supabase-js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export type UserRole = "guru" | "shishya";

export type Profile = {
  id: string;
  email: string;
  role: UserRole;
  full_name: string | null;
  avatar_url: string | null;
  onboarding_complete: boolean;
  created_at: string;
};

export type GuruProfile = {
  id: string;
  user_id: string;
  display_name: string;
  location: string;
  languages: string[];
  specializations: string[];
  years_experience: number;
  lineage: string;
  credentials: string;
  bio: string;
  hourly_rate: number;
  availability: Record<string, string[]>; // { "monday": ["09:00","10:00"], ... }
  is_verified: boolean;
  is_active: boolean;
  created_at: string;
};

export type ShishyaProfile = {
  id: string;
  user_id: string;
  display_name: string;
  age: number | null;
  location: string;
  language_preference: string;
  learning_goals: string[];
  skill_level: "beginner" | "some_exposure" | "practiced";
  guru_preference: string;
  created_at: string;
};

// ---------------------------------------------------------------------------
// Browser client — use in Client Components ("use client")
// ---------------------------------------------------------------------------
let browserClient: ReturnType<typeof createClient> | null = null;

export function getBrowserClient() {
  if (browserClient) return browserClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
    );
  }

  browserClient = createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });

  return browserClient;
}

// ---------------------------------------------------------------------------
// Server / Route Handler client — use in API routes and Server Components
// Uses service role key to bypass RLS when needed
// ---------------------------------------------------------------------------
export function getServerClient() {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local"
    );
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Fetch the profile row for the currently signed-in user (browser). */
export async function getMyProfile(): Promise<Profile | null> {
  const supabase = getBrowserClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return data ?? null;
}

/** Sign in with email + password. */
export async function signInWithEmail(email: string, password: string) {
  const supabase = getBrowserClient();
  return supabase.auth.signInWithPassword({ email, password });
}

/** Sign up with email + password. Role is stored in user_metadata. */
export async function signUpWithEmail(
  email: string,
  password: string,
  role: UserRole,
  fullName: string
) {
  const supabase = getBrowserClient();
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: { role, full_name: fullName },
      emailRedirectTo: `${getBaseUrl()}/auth/callback`,
    },
  });
}

/** Sign in with Google OAuth. */
export async function signInWithGoogle(role?: UserRole) {
  const supabase = getBrowserClient();
  return supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${getBaseUrl()}/auth/callback`,
      queryParams: role ? { role } : undefined,
    },
  });
}

/** Sign out. */
export async function signOut() {
  const supabase = getBrowserClient();
  return supabase.auth.signOut();
}

/** Send password reset email. */
export async function sendPasswordReset(email: string) {
  const supabase = getBrowserClient();
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getBaseUrl()}/auth/reset-password`,
  });
}

/** Update password (used on reset-password page after redirect). */
export async function updatePassword(newPassword: string) {
  const supabase = getBrowserClient();
  return supabase.auth.updateUser({ password: newPassword });
}

function getBaseUrl() {
  if (typeof window !== "undefined") return window.location.origin;
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
