import { type NextRequest, NextResponse } from "next/server";

// ---------------------------------------------------------------------------
// proxy.ts — Next.js 16 request interceptor (replaces middleware.ts)
//
// Currently set to PASSTHROUGH for local UI testing.
// Route protection is handled client-side via useAuth() in each page.
// Uncomment the full guard logic below when Supabase is connected.
// ---------------------------------------------------------------------------

export async function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
