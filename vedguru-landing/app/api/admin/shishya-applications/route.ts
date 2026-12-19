import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") {
    return { supabase, user: null, response: NextResponse.json({ error: "Admin access required" }, { status: 403 }) };
  }
  return { supabase, user, response: null };
}

export async function GET() {
  try {
    const { supabase, response } = await requireAdmin();
    if (response) return response;
    const { data, error } = await supabase.from("shishya_profiles")
      .select("id,user_id,display_name,age,location,student_phone,upanayanam_conducted,upanayanam_date,upanayanam_proof_path,gotram,veda_followed,parent_name,parent_relationship,parent_phone,referral_code,application_status,admin_review_note,created_at,profiles(email)")
      .order("created_at", { ascending: false });
    if (error) throw error;

    const applications = await Promise.all((data ?? []).map(async (application) => {
      let proofUrl: string | null = null;
      if (application.upanayanam_proof_path) {
        const { data: signed } = await supabase.storage.from("upanayanam-proofs")
          .createSignedUrl(application.upanayanam_proof_path, 300);
        proofUrl = signed?.signedUrl ?? null;
      }
      return { ...application, proofUrl };
    }));
    return NextResponse.json({ applications });
  } catch (error) {
    console.error("[admin shishya applications]", error);
    return NextResponse.json({ error: "Unable to load applications." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { supabase, response } = await requireAdmin();
    if (response) return response;
    const body = await request.json();
    const applicationId = String(body.applicationId ?? "");
    const decision = String(body.decision ?? "");
    const reviewNote = String(body.reviewNote ?? "").trim().slice(0, 1000);
    if (!applicationId || !["approved", "rejected"].includes(decision)) {
      return NextResponse.json({ error: "A valid application and decision are required." }, { status: 400 });
    }
    const { error } = await supabase.rpc("review_shishya_application", {
      application_id: applicationId,
      decision,
      review_note: reviewNote || null,
    });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[admin review shishya]", error);
    return NextResponse.json({ error: "Unable to update application status." }, { status: 500 });
  }
}
