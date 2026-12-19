import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const path = request.nextUrl.pathname;
  const protectedPath = /^\/(dashboard|onboarding)(\/|$)/.test(path);

  if (!url || !key) {
    if (protectedPath) {
      const login = request.nextUrl.clone();
      login.pathname = "/auth/login";
      login.searchParams.set("next", path);
      return NextResponse.redirect(login);
    }
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values) {
        values.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        values.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();

  if (protectedPath && !user) {
    const login = request.nextUrl.clone();
    login.pathname = "/auth/login";
    login.searchParams.set("next", path);
    return NextResponse.redirect(login);
  }

  if (user && (path.startsWith("/dashboard/") || path.startsWith("/onboarding/"))) {
    const { data: profile } = await supabase.from("profiles").select("role,is_suspended,onboarding_complete").eq("id", user.id).maybeSingle();
    const role = profile?.role;
    if (!profile || profile.is_suspended || (role !== "guru" && role !== "shishya" && role !== "admin")) {
      await supabase.auth.signOut();
      const login = request.nextUrl.clone();
      login.pathname = "/auth/login";
      login.searchParams.set("error", "account_unavailable");
      return NextResponse.redirect(login);
    }
    const expectedRole = path.includes("/admin") ? "admin" : path.includes("/guru") ? "guru" : path.includes("/shishya") ? "shishya" : null;
    if (expectedRole && expectedRole !== role) {
      const target = request.nextUrl.clone();
      target.pathname = profile.onboarding_complete ? `/dashboard/${role}` : `/onboarding/${role}`;
      target.search = "";
      return NextResponse.redirect(target);
    }
    if (path.startsWith("/dashboard/") && role !== "admin" && !profile.onboarding_complete) {
      const target = request.nextUrl.clone();
      target.pathname = `/onboarding/${role}`;
      target.search = "";
      return NextResponse.redirect(target);
    }
  }
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"] };
