import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    if (profile?.role !== "guru") return NextResponse.json({ error: "Guru account required" }, { status: 403 });

    const body = await request.json();
    const displayName = String(body.name ?? "").trim();
    const location = String(body.location ?? "").trim();
    const bio = String(body.bio ?? "").trim();
    const experience = Number(body.experience ?? 0);
    const rate = body.rate == null ? null : Number(body.rate);
    const strings = (value: unknown, max: number) => Array.isArray(value) ? value.filter((v): v is string => typeof v === "string").slice(0, max) : [];
    if (!displayName || !location || !bio || !Number.isInteger(experience) || experience < 0 || experience > 100 || (rate !== null && (!Number.isFinite(rate) || rate < 0))) {
      return NextResponse.json({ error: "Please provide valid Guru profile details." }, { status: 400 });
    }
    const { error } = await supabase.from("guru_profiles").upsert({
      user_id: user.id, display_name: displayName, location, bio,
      lineage: String(body.lineage ?? "").trim(), credentials: String(body.credentials ?? "").trim(),
      years_experience: experience, hourly_rate: rate, specializations: strings(body.specializations, 30),
      languages: strings(body.languages, 15), available_days: strings(body.availability, 7), time_slots: strings(body.timeSlots, 50),
    }, { onConflict: "user_id" });
    if (error) throw error;
    const { error: profileError } = await supabase.from("profiles").update({ full_name: displayName }).eq("id", user.id);
    if (profileError) throw profileError;
    const { error: completionError } = await supabase.rpc("complete_my_onboarding");
    if (completionError) throw completionError;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[guru onboarding]", error);
    return NextResponse.json({ error: "Unable to save Guru profile." }, { status: 500 });
  }
}
