import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

const levels = ["beginner", "some_exposure", "practiced"];
const preferences = ["any", "senior", "modern", "same_region"];
const allowedProofTypes = ["image/jpeg", "image/png", "application/pdf"];
const MAX_PROOF_SIZE = 5 * 1024 * 1024;

async function getShishyaUser() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, error: NextResponse.json({ error: "Please sign in again." }, { status: 401 }) };
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "shishya") return { supabase, user: null, error: NextResponse.json({ error: "A Shishya account is required." }, { status: 403 }) };
  return { supabase, user, error: null };
}

export async function GET() {
  try {
    const { supabase, user, error } = await getShishyaUser();
    if (error || !user) return error!;
    const { data, error: queryError } = await supabase
      .from("shishya_profiles")
      .select("application_status, admin_review_note, reviewed_at")
      .eq("user_id", user.id)
      .maybeSingle();
    if (queryError) throw queryError;
    return NextResponse.json({
      applicationStatus: data?.application_status ?? "not_submitted",
      reviewNote: data?.admin_review_note ?? null,
      reviewedAt: data?.reviewed_at ?? null,
    });
  } catch (error) {
    console.error("[shishya application status]", error);
    return NextResponse.json({ error: "Unable to load application status." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let uploadedPath: string | null = null;
  let supabaseForCleanup: Awaited<ReturnType<typeof createSupabaseServerClient>> | null = null;

  try {
    const auth = await getShishyaUser();
    if (auth.error || !auth.user) return auth.error!;
    const supabase = auth.supabase;
    supabaseForCleanup = supabase;
    const user = auth.user;
    const form = await request.formData();

    const name = String(form.get("name") ?? "").trim();
    const location = String(form.get("location") ?? "").trim();
    const phone = String(form.get("studentPhone") ?? "").trim();
    const parentName = String(form.get("parentName") ?? "").trim();
    const parentRelationship = String(form.get("parentRelationship") ?? "").trim();
    const parentPhone = String(form.get("parentPhone") ?? "").trim();
    const gotram = String(form.get("gotram") ?? "").trim();
    const veda = String(form.get("vedaFollowed") ?? "").trim();
    const upanayanam = String(form.get("upanayanamConducted") ?? "") === "yes";
    const upanayanamDateValue = String(form.get("upanayanamDate") ?? "").trim();
    const referralCode = String(form.get("referralCode") ?? "").trim().toUpperCase();
    const ageValue = String(form.get("age") ?? "").trim();
    const age = ageValue ? Number(ageValue) : null;
    const level = String(form.get("level") ?? "beginner");
    const preference = String(form.get("guruPreference") ?? "any");
    const language = String(form.get("language") ?? "Tamil");
    const goals = String(form.get("goals") ?? "general").split(",").map((item) => item.trim()).filter(Boolean).slice(0, 20);
    const proof = form.get("upanayanamProof");

    if (!name || !location || !phone || !parentName || !parentRelationship || !parentPhone ||
        !gotram || !veda || !/^\+?[0-9\s()-]{8,18}$/.test(phone) ||
        !/^\+?[0-9\s()-]{8,18}$/.test(parentPhone) ||
        (age !== null && (!Number.isInteger(age) || age < 1 || age > 120)) ||
        !levels.includes(level) || !preferences.includes(preference)) {
      return NextResponse.json({ error: "Please complete all required fields with valid details." }, { status: 400 });
    }

    if (upanayanam && !upanayanamDateValue) {
      return NextResponse.json({ error: "Please enter the Upanayanam date." }, { status: 400 });
    }
    if (upanayanam && !(proof instanceof File && proof.size > 0)) {
      return NextResponse.json({ error: "Please upload the Upanayanam proof." }, { status: 400 });
    }
    if (proof instanceof File && proof.size > 0) {
      if (!allowedProofTypes.includes(proof.type) || proof.size > MAX_PROOF_SIZE) {
        return NextResponse.json({ error: "Proof must be a JPG, PNG or PDF up to 5 MB." }, { status: 400 });
      }
      const extension = proof.type === "application/pdf" ? "pdf" : proof.type === "image/png" ? "png" : "jpg";
      uploadedPath = `${user.id}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from("upanayanam-proofs")
        .upload(uploadedPath, proof, { contentType: proof.type, upsert: false });
      if (uploadError) throw uploadError;
    }

    const { error: saveError } = await supabase.from("shishya_profiles").upsert({
      user_id: user.id,
      display_name: name,
      age,
      location,
      language_preference: language.slice(0, 40),
      learning_goals: goals,
      skill_level: level,
      guru_preference: preference,
      student_phone: phone,
      upanayanam_conducted: upanayanam,
      upanayanam_date: upanayanam ? upanayanamDateValue : null,
      upanayanam_proof_path: upanayanam ? uploadedPath : null,
      gotram,
      veda_followed: veda,
      parent_name: parentName,
      parent_relationship: parentRelationship,
      parent_phone: parentPhone,
      referral_code: referralCode || null,
    }, { onConflict: "user_id" });
    if (saveError) throw saveError;

    const { error: profileError } = await supabase.from("profiles").update({ full_name: name }).eq("id", user.id);
    if (profileError) throw profileError;
    const { error: completionError } = await supabase.rpc("complete_my_onboarding");
    if (completionError) throw completionError;

    return NextResponse.json({ success: true, applicationStatus: "pending" });
  } catch (error) {
    if (uploadedPath && supabaseForCleanup) {
      await supabaseForCleanup.storage.from("upanayanam-proofs").remove([uploadedPath]);
    }
    console.error("[shishya application]", error);
    return NextResponse.json({ error: "Unable to submit your application. Please try again." }, { status: 500 });
  }
}
