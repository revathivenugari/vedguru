import { NextRequest, NextResponse } from "next/server";

// ---------------------------------------------------------------------------
// Waitlist API Route
// Stores sign-ups in a Supabase table called "waitlist".
//
// Setup:
//   1. Create a Supabase project at https://supabase.com
//   2. Run this SQL in the Supabase SQL editor:
//        create table waitlist (
//          id uuid primary key default gen_random_uuid(),
//          name text not null,
//          email text not null unique,
//          phone text,
//          role text not null default 'student',
//          created_at timestamptz default now()
//        );
//   3. Add these to your .env.local:
//        SUPABASE_URL=https://xxxx.supabase.co
//        SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
// ---------------------------------------------------------------------------

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, role } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    // If Supabase is not yet configured, log and return success
    // (useful during development before Supabase is set up)
    if (!supabaseUrl || !supabaseKey) {
      console.log("[waitlist] Supabase not configured. Would have saved:", {
        name,
        email,
        phone,
        role,
      });
      return NextResponse.json({ success: true });
    }

    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { error } = await supabase
      .from("waitlist")
      .insert([{ name, email, phone: phone || null, role }]);

    if (error) {
      // Duplicate email — treat as success (user already signed up)
      if (error.code === "23505") {
        return NextResponse.json({ success: true, alreadyRegistered: true });
      }
      throw new Error(error.message);
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error("[waitlist] Error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
