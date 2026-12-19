import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from("profiles").select("role,onboarding_complete,is_suspended").eq("id", user.id).maybeSingle();
        if (profile && !profile.is_suspended && (profile.role === "guru" || profile.role === "shishya" || profile.role === "admin")) {
          const destination = profile.onboarding_complete ? "/dashboard/" + profile.role : "/onboarding/" + profile.role;
          return NextResponse.redirect(new URL(safeNext === "/" ? destination : safeNext, origin));
        }
      }
    }
  }
  return NextResponse.redirect(new URL("/auth/login?error=authentication_failed", origin));
}
