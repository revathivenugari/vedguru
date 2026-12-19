"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ArrowRight, UploadCloud } from "lucide-react";
import OnboardingLayout from "@/components/OnboardingLayout";

const STEPS = [{ label: "Shishya Application" }];

const inputClass = "w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-300";
const labelClass = "mb-1.5 block text-sm font-semibold text-stone-700";

export default function ShishyaOnboardingPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [upanayanam, setUpanayanam] = useState("yes");
  const [proof, setProof] = useState<File | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);
    const form = new FormData(event.currentTarget);
    form.set("upanayanamConducted", upanayanam);
    if (proof) form.set("upanayanamProof", proof);

    try {
      const response = await fetch("/api/onboarding/shishya", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit your application.");
      router.replace("/dashboard/shishya");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit your application.");
      setSaving(false);
    }
  }

  return (
    <OnboardingLayout steps={STEPS} currentStep={0} role="shishya">
      <div className="mx-auto max-w-2xl">
        <span className="section-tag">Shishya registration</span>
        <h1 className="mt-4 font-display text-3xl text-[var(--maroon)]">Student application</h1>
        <p className="mb-7 mt-2 text-sm text-stone-600">
          Please share these details. Our team will verify your application before enabling course access.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-display text-xl text-[var(--maroon)]">Personal details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Student full name *" name="name" required />
              <Field label="Age" name="age" type="number" min="1" max="120" />
              <Field label="City / Location *" name="location" required />
              <Field label="Student phone number *" name="studentPhone" type="tel" required />
              <div>
                <label className={labelClass}>Preferred language</label>
                <select name="language" className={inputClass} defaultValue="Tamil">
                  {["Tamil", "Telugu", "Kannada", "Sanskrit", "Hindi", "English", "Malayalam", "Marathi"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-display text-xl text-[var(--maroon)]">Vedic background</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Has Upanayanam been conducted? *</label>
                <select value={upanayanam} onChange={(e) => { setUpanayanam(e.target.value); setProof(null); }} className={inputClass}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              <Field label="Gotram *" name="gotram" required placeholder="Enter your Gotram" />
              <div>
                <label className={labelClass}>Veda followed *</label>
                <select name="vedaFollowed" required className={inputClass} defaultValue="">
                  <option value="" disabled>Select Veda</option>
                  {["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda", "Not sure"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              {upanayanam === "yes" && (
                <>
                  <Field label="Upanayanam date *" name="upanayanamDate" type="date" required />
                  <div>
                    <label className={labelClass}>Upload Upanayanam proof * (JPG, PNG or PDF; max 5 MB)</label>
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-4 py-3 text-sm text-stone-700">
                      <UploadCloud size={20} className="text-amber-700" />
                      <span className="min-w-0 flex-1 truncate">{proof?.name || "Choose photograph or document"}</span>
                      <input type="file" accept="image/jpeg,image/png,application/pdf" className="sr-only"
                        onChange={(e) => setProof(e.target.files?.[0] || null)} />
                    </label>
                  </div>
                </>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-display text-xl text-[var(--maroon)]">Parent / guardian details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Parent / guardian name *" name="parentName" required />
              <div>
                <label className={labelClass}>Relationship *</label>
                <select name="parentRelationship" required className={inputClass} defaultValue="">
                  <option value="" disabled>Select relationship</option>
                  {["Father", "Mother", "Guardian"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <Field label="Parent / guardian phone *" name="parentPhone" type="tel" required />
            </div>
          </section>

          <section className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-display text-xl text-[var(--maroon)]">Learning preferences</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Current learning level</label>
                <select name="level" className={inputClass} defaultValue="beginner">
                  <option value="beginner">Beginner</option>
                  <option value="some_exposure">Some exposure</option>
                  <option value="practiced">Practiced</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Guru preference</label>
                <select name="guruPreference" className={inputClass} defaultValue="any">
                  <option value="any">Any available Guru</option>
                  <option value="senior">Senior Guru</option>
                  <option value="modern">Tech-comfortable Guru</option>
                  <option value="same_region">Same region / dialect</option>
                </select>
              </div>
              <Field label="Referral code (optional)" name="referralCode" placeholder="Enter referral code if you have one" />
            </div>
            <input type="hidden" name="goals" value="general" />
          </section>

          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <div className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-stone-700">
            By submitting, you confirm that the information is correct. Your application will remain pending until VedGuru reviews it.
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full justify-center" style={{ padding: "13px 22px" }}>
            {saving ? <Loader2 size={17} className="animate-spin" /> : <>Submit application <ArrowRight size={16} /></>}
          </button>
        </form>
      </div>
    </OnboardingLayout>
  );
}

function Field({ label, name, type = "text", required = false, placeholder, min, max }: {
  label: string; name: string; type?: string; required?: boolean; placeholder?: string; min?: string; max?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>{label}</label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder}
        min={min} max={max} className={inputClass} />
    </div>
  );
}
