"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, XCircle, RefreshCw, LogOut, BookOpen, ExternalLink } from "lucide-react";
import { signOut } from "@/lib/supabase";

type Application = {
  id: string;
  user_id: string;
  display_name: string;
  age: number | null;
  location: string | null;
  student_phone: string | null;
  upanayanam_conducted: boolean;
  upanayanam_date: string | null;
  gotram: string | null;
  veda_followed: string | null;
  parent_name: string | null;
  parent_relationship: string | null;
  parent_phone: string | null;
  referral_code: string | null;
  application_status: "pending" | "approved" | "rejected";
  admin_review_note: string | null;
  created_at: string;
  proofUrl: string | null;
  profiles: { email?: string } | null;
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/shishya-applications", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to load applications.");
      setApplications(result.applications || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load applications.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadApplications(); }, [loadApplications]);

  async function review(applicationId: string, decision: "approved" | "rejected") {
    setBusyId(applicationId);
    setError("");
    try {
      const response = await fetch("/api/admin/shishya-applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, decision, reviewNote: notes[applicationId] || "" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to update application.");
      await loadApplications();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update application.");
    } finally {
      setBusyId("");
    }
  }

  async function handleSignOut() {
    await signOut();
    router.replace("/auth/login");
  }

  const pending = applications.filter((item) => item.application_status === "pending").length;
  const approved = applications.filter((item) => item.application_status === "approved").length;
  const rejected = applications.filter((item) => item.application_status === "rejected").length;

  return (
    <main className="min-h-screen bg-stone-50">
      <header className="border-b border-amber-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-600 text-white"><BookOpen size={19} /></span>
            <div><p className="font-display text-xl font-bold text-rose-950">VedGuru Admin</p><p className="text-xs text-stone-500">Shishya application review</p></div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => void loadApplications()} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"><RefreshCw size={15} /> Refresh</button>
            <button onClick={handleSignOut} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"><LogOut size={15} /> Sign out</button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8">
        <h1 className="font-display text-3xl text-rose-950">Shishya applications</h1>
        <p className="mt-1 text-sm text-stone-600">Review student information and verify submitted Upanayanam proof.</p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Summary label="Pending review" value={pending} />
          <Summary label="Approved" value={approved} />
          <Summary label="Rejected" value={rejected} />
        </div>

        {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {loading ? <p className="py-12 text-center text-stone-500">Loading applications…</p> :
          applications.length === 0 ? <p className="mt-8 rounded-xl border bg-white p-8 text-center text-stone-500">No Shishya applications submitted yet.</p> :
          <div className="mt-6 space-y-4">
            {applications.map((item) => (
              <article key={item.id} className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl text-rose-950">{item.display_name}</h2>
                    <p className="mt-1 text-sm text-stone-500">{item.profiles?.email || "Email unavailable"} · Submitted {new Date(item.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${item.application_status === "approved" ? "bg-green-50 text-green-700" : item.application_status === "rejected" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-800"}`}>{item.application_status}</span>
                </div>

                <div className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <Detail label="Age / Location" value={[`Age: ${item.age ?? "—"}`, item.location].filter(Boolean).join(" · ")} />
                  <Detail label="Student phone" value={item.student_phone} />
                  <Detail label="Gotram" value={item.gotram} />
                  <Detail label="Veda followed" value={item.veda_followed} />
                  <Detail label="Upanayanam" value={item.upanayanam_conducted ? `Yes · ${item.upanayanam_date || "Date not given"}` : "No"} />
                  <Detail label="Parent / guardian" value={[`${item.parent_name || "—"} (${item.parent_relationship || "—"})`, item.parent_phone].join(" · ")} />
                  <Detail label="Referral code" value={item.referral_code || "Not provided"} />
                </div>

                {item.proofUrl && <a href={item.proofUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-800 underline"><ExternalLink size={15} /> View Upanayanam proof</a>}

                {item.application_status === "pending" && (
                  <div className="mt-5 border-t border-stone-100 pt-4">
                    <label className="mb-1.5 block text-xs font-semibold text-stone-600">Review note (optional)</label>
                    <textarea value={notes[item.id] || ""} onChange={(e) => setNotes((current) => ({ ...current, [item.id]: e.target.value }))}
                      rows={2} maxLength={1000} placeholder="Add a note for your records…" className="w-full rounded-lg border border-stone-200 p-3 text-sm outline-none focus:ring-2 focus:ring-amber-200" />
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button disabled={busyId === item.id} onClick={() => void review(item.id, "approved")} className="flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"><CheckCircle2 size={16} /> Approve</button>
                      <button disabled={busyId === item.id} onClick={() => void review(item.id, "rejected")} className="flex items-center gap-2 rounded-lg bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"><XCircle size={16} /> Reject</button>
                    </div>
                  </div>
                )}
                {item.admin_review_note && <p className="mt-3 text-sm text-stone-600">Review note: {item.admin_review_note}</p>}
              </article>
            ))}
          </div>
        }
      </div>
    </main>
  );
}

function Summary({ label, value }: { label: string; value: number }) {
  return <div className="rounded-xl border border-amber-100 bg-white p-4"><p className="text-sm text-stone-500">{label}</p><p className="mt-1 text-2xl font-bold text-rose-950">{value}</p></div>;
}

function Detail({ label, value }: { label: string; value: string | null | undefined }) {
  return <div><p className="text-xs text-stone-500">{label}</p><p className="mt-0.5 break-words font-medium text-stone-800">{value || "—"}</p></div>;
}
