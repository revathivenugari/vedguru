import { NextRequest, NextResponse } from "next/server";

// ---------------------------------------------------------------------------
// OAuth callback handler
// Supabase redirects here after Google OAuth with a ?code= param.
// We exchange the code for a session, then redirect based on role.
// ---------------------------------------------------------------------------
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    try {
      const supabaseUrl =
        process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey =
        process.env.SUPABASE_SERVICE_ROLE_KEY ??
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (supabaseUrl && supabaseKey) {
        const { createClient } = await import("@supabase/supabase-js");
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { data } = await supabase.auth.exchangeCodeForSession(code);

        if (data?.user) {
          const role = data.user.user_metadata?.role;
          // New user — send to onboarding; existing user — send to dashboard
          const isNew = data.user.created_at === data.user.updated_at;
          if (isNew || !role) {
            return NextResponse.redirect(`${origin}/auth/register`);
          }
          const dest =
            role === "guru"
              ? "/onboarding/guru"
              : "/onboarding/shishya";
          return NextResponse.redirect(`${origin}${dest}`);
        }
      }
    } catch {
      // fall through to default redirect
    }
  }

  return NextResponse.redirect(`${origin}${next}`);
}
