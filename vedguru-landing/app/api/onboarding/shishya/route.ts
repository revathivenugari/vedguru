import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

const levels = ["beginner", "some_exposure", "practiced"];
const preferences = ["any", "senior", "modern", "same_region"];

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    if (profile?.role !== "shishya") return NextResponse.json({ error: "Shishya account required" }, { status: 403 });

    const body = await request.json();
    const displayName = String(body.name ?? "").trim();
    const location = String(body.location ?? "").trim();
    const age = body.age == null ? null : Number(body.age);
    const level = String(body.level ?? "");
    const preference = String(body.guruPreference ?? "");
    const goals = Array.isArray(body.goals) ? body.goals.filter((v): v is string => typeof v === "string").slice(0, 20) : [];
    if (!displayName || !location || (age !== null && (!Number.isInteger(age) || age < 1 || age > 120)) || !levels.includes(level) || !preferences.includes(preference) || !goals.length) {
      return NextResponse.json({ error: "Please provide valid student profile details." }, { status: 400 });
    }
    const { error } = await supabase.from("shishya_profiles").upsert({
      user_id: user.id, display_name: displayName, age, location,
      language_preference: String(body.language ?? "Tamil").slice(0, 40),
      learning_goals: goals, skill_level: level, guru_preference: preference,
    }, { onConflict: "user_id" });
    if (error) throw error;
    const { error: profileError } = await supabase.from("profiles").update({ full_name: displayName }).eq("id", user.id);
    if (profileError) throw profileError;
    const { error: completionError } = await supabase.rpc("complete_my_onboarding");
    if (completionError) throw completionError;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[shishya onboarding]", error);
    return NextResponse.json({ error: "Unable to save student profile." }, { status: 500 });
  }
}
