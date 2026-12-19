import { createClient } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "./supabase-browser";

export type UserRole = "guru" | "shishya" | "admin";
export type Profile = { id: string; email: string; role: UserRole; full_name: string | null; avatar_url: string | null; onboarding_complete: boolean; created_at: string };
export type GuruProfile = { id: string; user_id: string; display_name: string; location: string; languages: string[]; specializations: string[]; years_experience: number; lineage: string; credentials: string; bio: string; hourly_rate: number; availability: Record<string, string[]>; is_verified: boolean; is_active: boolean; created_at: string };
export type ShishyaProfile = { id: string; user_id: string; display_name: string; age: number | null; location: string; language_preference: string; learning_goals: string[]; skill_level: "beginner" | "some_exposure" | "practiced"; guru_preference: string; created_at: string };

// Compatibility export: browser-side auth must use the cookie-aware SSR browser client.
export function getBrowserClient() { return getSupabaseBrowserClient(); }

// Use only in trusted server code. Never import this helper into a Client Component.
export function getServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing Supabase server environment variables.");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function getMyProfile(): Promise<Profile | null> {
  const supabase = getSupabaseBrowserClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data, error } = await supabase.from("profiles").select("id,email,role,full_name,avatar_url,onboarding_complete,created_at").eq("id", user.id).maybeSingle();
  if (error) throw error;
  return data as Profile | null;
}
export async function signInWithEmail(email: string, password: string) {
  return getSupabaseBrowserClient().auth.signInWithPassword({ email: email.trim(), password });
}
export async function signUpWithEmail(email: string, password: string, role: UserRole, fullName: string) {
  return getSupabaseBrowserClient().auth.signUp({
    email: email.trim(), password,
    options: { data: { role, full_name: fullName.trim() }, emailRedirectTo: `${getBaseUrl()}/auth/callback?next=${encodeURIComponent(role === "guru" ? "/onboarding/guru" : "/onboarding/shishya")}` },
  });
}
export async function resendSignupConfirmation(email: string) {\n  return getSupabaseBrowserClient().auth.resend({ type: "signup", email: email.trim(), options: { emailRedirectTo: `${getBaseUrl()}/auth/callback?next=/onboarding/shishya` } });\n}\nexport async function signInWithGoogle(role?: UserRole) {
  return getSupabaseBrowserClient().auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${getBaseUrl()}/auth/callback`, queryParams: role ? { role } : undefined },
  });
}
export async function signOut() { return getSupabaseBrowserClient().auth.signOut(); }
export async function sendPasswordReset(email: string) {
  return getSupabaseBrowserClient().auth.resetPasswordForEmail(email.trim(), { redirectTo: `${getBaseUrl()}/auth/callback?next=/auth/reset-password` });
}
export async function updatePassword(newPassword: string) { return getSupabaseBrowserClient().auth.updateUser({ password: newPassword }); }
function getBaseUrl() {
  if (typeof window !== "undefined") return window.location.origin;
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
