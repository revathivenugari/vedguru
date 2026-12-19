"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "./supabase-browser";

export type UserRole = "guru" | "shishya" | "admin";
type AuthState = { user: User | null; role: UserRole | null; loading: boolean; refreshProfile: () => Promise<void> };
const AuthContext = createContext<AuthState>({ user: null, role: null, loading: true, refreshProfile: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    const { data: { user: currentUser }, error } = await supabase.auth.getUser();
    if (error || !currentUser) { setUser(null); setRole(null); return; }
    setUser(currentUser);
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", currentUser.id).maybeSingle();
    setRole(profile?.role === "guru" || profile?.role === "shishya" || profile?.role === "admin" ? profile.role : null);
  }, []);

  useEffect(() => {
    // Keep public pages renderable before a developer configures Supabase.
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setLoading(false);
      return;
    }
    const supabase = getSupabaseBrowserClient();
    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      if (active) queueMicrotask(() => { if (active) void refreshProfile(); });
    });
    void refreshProfile().finally(() => { if (active) setLoading(false); });
    return () => { active = false; subscription.unsubscribe(); };
  }, [refreshProfile]);

  return <AuthContext.Provider value={{ user, role, loading, refreshProfile }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
