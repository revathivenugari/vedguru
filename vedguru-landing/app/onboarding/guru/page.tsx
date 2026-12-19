"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Loader2, Plus, X } from "lucide-react";
import OnboardingLayout from "@/components/OnboardingLayout";
import AuthInput from "@/components/ui/AuthInput";

const STEPS = [
  { label: "Personal Info" },
  { label: "Credentials" },
  { label: "Specializations" },
  { label: "Availability" },
];

const SPECIALIZATIONS = [
  "Sandhyavandanam", "Sanskrit", "Vedic Chanting", "Daily Rituals",
  "Gayatri Mantra", "Rudram / Chamakam", "Vishnu Sahasranama",
  "Upanishads", "Agnihotra", "Puja Vidhi", "Jyotisha", "Dharma Shastras",
];

const LANGUAGES = ["Tamil", "Telugu", "Kannada", "Sanskrit", "Hindi", "English", "Malayalam", "Marathi"];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const TIME_SLOTS = [
  "05:00–07:00", "07:00–09:00", "09:00–11:00",
  "11:00–13:00", "16:00–18:00", "18:00–20:00", "20:00–22:00",
];

const slide = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit:   { opacity: 0, x: -40 },
};

export default function GuruOnboardingPage() {
  const router = useRouter();
  const [step, setStep]     = useState(0);
  const [saving, setSaving] = useState(false);
  const [direction, setDir] = useState(1);

  // Step 0 — Personal info
  const [name, setName]         = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio]           = useState("");
  const [rate, setRate]         = useState("");

  // Step 1 — Credentials
  const [lineage, setLineage]       = useState("");
  const [credentials, setCredentials] = useState("");
  const [experience, setExperience]   = useState("");

  // Step 2 — Specializations & languages
  const [specs, setSpecs]         = useState<string[]>([]);
  const [langs, setLangs]         = useState<string[]>(["Tamil"]);
  const [customSpec, setCustomSpec] = useState("");

  // Step 3 — Availability
  const [availability, setAvailability] = useState<Record<string, boolean>>({});
  const [timeSlots, setTimeSlots]       = useState<string[]>([]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): Record<string, string> => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!name.trim())     e.name     = "Name is required";
      if (!location.trim()) e.location = "Location is required";
      if (!bio.trim())      e.bio      = "A short bio is required";
    }
    if (step === 1) {
      if (!lineage.trim())     e.lineage     = "Lineage / sampradaya is required";
      if (!experience.trim())  e.experience  = "Years of experience is required";
    }
    if (step === 2 && specs.length === 0) e.specs = "Add at least one specialization";
    if (step === 3 && timeSlots.length === 0) e.time = "Select at least one time slot";
    return e;
  };

  const go = (dir: 1 | -1) => {
    if (dir === 1) {
      const errs = validate();
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }
    setErrors({});
    setDir(dir);
    setStep((s) => s + dir);
  };

  const toggleSpec = (s: string) =>
    setSpecs((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const addCustomSpec = () => {
    const trimmed = customSpec.trim();
    if (trimmed && !specs.includes(trimmed)) {
      setSpecs((prev) => [...prev, trimmed]);
    }
    setCustomSpec("");
  };

  const toggleLang = (l: string) =>
    setLangs((prev) => prev.includes(l) ? prev.filter((x) => x !== l) : [...prev, l]);

  const toggleDay = (d: string) =>
    setAvailability((prev) => ({ ...prev, [d]: !prev[d] }));

  const toggleTime = (t: string) =>
    setTimeSlots((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);

  const handleFinish = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      const response = await fetch("/api/onboarding/guru", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, location, bio, rate: rate ? parseFloat(rate) : null,
          lineage, credentials, experience: experience ? parseInt(experience) : null,
          specializations: specs, languages: langs,
          availability: Object.entries(availability).filter(([, v]) => v).map(([k]) => k),
          timeSlots,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Unable to save your profile.");
      router.replace("/dashboard/guru");
    } catch (error) {
      setErrors({ submit: error instanceof Error ? error.message : "Unable to save your profile." });
      setSaving(false);
    }
  };

  return (
    <OnboardingLayout steps={STEPS} currentStep={step} role="guru">
      <div className="max-w-xl">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* ── Step 0: Personal Info ── */}
            {step === 0 && (
              <StepCard tag="Step 1 of 4" title="Your Profile"
                subtitle="This will be shown to students when they browse gurus.">
                <div className="flex flex-col gap-4">
                  <AuthInput label="Display Name" type="text" placeholder="e.g. Pandit Venkatesh Rao"
                    value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
                  <AuthInput label="Location (City, State)" type="text" placeholder="e.g. Tirupati, Andhra Pradesh"
                    value={location} onChange={(e) => setLocation(e.target.value)} error={errors.location} />
                  <div className="flex flex-col gap-1.5">
                    <label className="font-body text-sm font-semibold" style={{ color: "var(--text-mid)" }}>
                      Short Bio <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>(shown on your profile)</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell students about your background, teaching style, and what they'll learn with you..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl font-body text-sm outline-none resize-none"
                      style={{
                        background: "#fff",
                        border: `1.5px solid ${errors.bio ? "#DC2626" : "var(--border-gold)"}`,
                        color: "var(--text-dark)",
                        fontFamily: "var(--font-body)",
                      }}
                    />
                    {errors.bio && <p className="font-body text-xs" style={{ color: "#DC2626" }}>{errors.bio}</p>}
                  </div>
                  <AuthInput label="Session Rate (₹ per hour, optional)" type="number" placeholder="e.g. 500"
                    value={rate} onChange={(e) => setRate(e.target.value)}
                    hint="You can update this later. Leave blank to discuss individually." />
                </div>
              </StepCard>
            )}

            {/* ── Step 1: Credentials ── */}
            {step === 1 && (
              <StepCard tag="Step 2 of 4" title="Credentials & Lineage"
                subtitle="Help us verify your background. This information is reviewed by our team.">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-body text-sm font-semibold" style={{ color: "var(--text-mid)" }}>
                      Sampradaya / Lineage *
                    </label>
                    <textarea rows={2} placeholder="e.g. Smarta, Vaishnava, Madhva, Iyengar, Sri Vaishnava..."
                      value={lineage} onChange={(e) => setLineage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl font-body text-sm outline-none resize-none"
                      style={{
                        background: "#fff",
                        border: `1.5px solid ${errors.lineage ? "#DC2626" : "var(--border-gold)"}`,
                        color: "var(--text-dark)", fontFamily: "var(--font-body)",
                      }}
                    />
                    {errors.lineage && <p className="font-body text-xs" style={{ color: "#DC2626" }}>{errors.lineage}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-body text-sm font-semibold" style={{ color: "var(--text-mid)" }}>
                      Qualifications / Training (optional)
                    </label>
                    <textarea rows={3}
                      placeholder="e.g. Completed Veda Patasala at Tirupati (2002–2010), studied under Pandit..."
                      value={credentials} onChange={(e) => setCredentials(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl font-body text-sm outline-none resize-none"
                      style={{
                        background: "#fff", border: "1.5px solid var(--border-gold)",
                        color: "var(--text-dark)", fontFamily: "var(--font-body)",
                      }}
                    />
                  </div>

                  <AuthInput label="Years of Teaching Experience *" type="number" placeholder="e.g. 12"
                    value={experience} onChange={(e) => setExperience(e.target.value)} error={errors.experience} />

                  {/* Info notice */}
                  <div className="flex gap-3 p-4 rounded-xl" style={{ background: "var(--gold-pale)", border: "1px solid var(--border-gold)" }}>
                    <span className="text-xl flex-shrink-0">ℹ️</span>
                    <p className="font-body text-xs leading-relaxed" style={{ color: "var(--text-mid)" }}>
                      Our team reviews all guru applications within 2–3 business days.
                      You may be asked to share additional documents or do a short video call verification.
                    </p>
                  </div>
                </div>
              </StepCard>
            )}

            {/* ── Step 2: Specializations ── */}
            {step === 2 && (
              <StepCard tag="Step 3 of 4" title="What do you teach?"
                subtitle="Select your specializations and teaching languages.">
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="font-body text-sm font-semibold mb-3" style={{ color: "var(--text-mid)" }}>Specializations *</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {SPECIALIZATIONS.map((s) => {
                        const active = specs.includes(s);
                        return (
                          <button key={s} type="button" onClick={() => toggleSpec(s)}
                            className="px-3 py-1.5 rounded-full font-body text-sm font-medium transition-all duration-200"
                            style={{
                              background: active ? "var(--maroon)" : "#fff",
                              color: active ? "#fff" : "var(--text-mid)",
                              border: `1.5px solid ${active ? "var(--maroon)" : "var(--border-gold)"}`,
                              cursor: "pointer",
                            }}>
                            {s}
                          </button>
                        );
                      })}
                    </div>
                    {/* Custom specialization */}
                    <div className="flex gap-2">
                      <input type="text" placeholder="Add custom specialization..."
                        value={customSpec} onChange={(e) => setCustomSpec(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCustomSpec())}
                        className="flex-1 px-3 py-2 rounded-xl font-body text-sm outline-none"
                        style={{ background: "#fff", border: "1.5px solid var(--border-gold)", color: "var(--text-dark)", fontFamily: "var(--font-body)" }}
                      />
                      <button type="button" onClick={addCustomSpec} className="px-3 py-2 rounded-xl"
                        style={{ background: "var(--gold-pale)", border: "1.5px solid var(--border-gold)", cursor: "pointer", color: "var(--gold)" }}>
                        <Plus size={16} />
                      </button>
                    </div>
                    {/* Custom tags */}
                    {specs.filter((s) => !SPECIALIZATIONS.includes(s)).length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {specs.filter((s) => !SPECIALIZATIONS.includes(s)).map((s) => (
                          <span key={s} className="flex items-center gap-1 px-3 py-1 rounded-full font-body text-xs font-medium"
                            style={{ background: "var(--maroon)", color: "#fff" }}>
                            {s}
                            <button type="button" onClick={() => toggleSpec(s)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.7)", padding: 0 }}>
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                    {errors.specs && <p className="font-body text-xs mt-1" style={{ color: "#DC2626" }}>{errors.specs}</p>}
                  </div>

                  <div>
                    <p className="font-body text-sm font-semibold mb-3" style={{ color: "var(--text-mid)" }}>Teaching Languages</p>
                    <div className="flex flex-wrap gap-2">
                      {LANGUAGES.map((l) => {
                        const active = langs.includes(l);
                        return (
                          <button key={l} type="button" onClick={() => toggleLang(l)}
                            className="px-3 py-1.5 rounded-full font-body text-sm font-medium transition-all duration-200"
                            style={{
                              background: active ? "var(--saffron)" : "#fff",
                              color: active ? "#fff" : "var(--text-mid)",
                              border: `1.5px solid ${active ? "var(--saffron)" : "var(--border-gold)"}`,
                              cursor: "pointer",
                            }}>
                            {l}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </StepCard>
            )}

            {/* ── Step 3: Availability ── */}
            {step === 3 && (
              <StepCard tag="Step 4 of 4" title="Set Your Availability"
                subtitle="Students will book sessions based on these slots. You can refine this later.">
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="font-body text-sm font-semibold mb-3" style={{ color: "var(--text-mid)" }}>Available Days</p>
                    <div className="flex flex-wrap gap-2">
                      {DAYS.map((d) => {
                        const active = !!availability[d];
                        return (
                          <button key={d} type="button" onClick={() => toggleDay(d)}
                            className="px-4 py-2 rounded-xl font-body text-sm font-medium transition-all duration-200"
                            style={{
                              background: active ? "var(--maroon)" : "#fff",
                              color: active ? "#fff" : "var(--text-mid)",
                              border: `1.5px solid ${active ? "var(--maroon)" : "var(--border-gold)"}`,
                              cursor: "pointer",
                            }}>
                            {d.slice(0, 3)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="font-body text-sm font-semibold mb-3" style={{ color: "var(--text-mid)" }}>Preferred Time Slots *</p>
                    <div className="grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((t) => {
                        const active = timeSlots.includes(t);
                        return (
                          <button key={t} type="button" onClick={() => toggleTime(t)}
                            className="px-3 py-3 rounded-xl font-body text-sm font-medium transition-all duration-200 text-center"
                            style={{
                              background: active ? "var(--saffron-pale)" : "#fff",
                              color: active ? "var(--saffron)" : "var(--text-mid)",
                              border: `2px solid ${active ? "var(--saffron)" : "var(--border-gold)"}`,
                              cursor: "pointer",
                            }}>
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && <p className="font-body text-xs mt-2" style={{ color: "#DC2626" }}>{errors.time}</p>}
                  </div>

                  <div className="flex gap-3 p-4 rounded-xl" style={{ background: "var(--saffron-pale)", border: "1px solid var(--border-gold)" }}>
                    <span className="text-xl flex-shrink-0">🙏</span>
                    <p className="font-body text-xs leading-relaxed" style={{ color: "var(--text-mid)" }}>
                      All times are in <strong>IST (Indian Standard Time)</strong>. International students see their local equivalent automatically.
                    </p>
                  </div>
                </div>
              </StepCard>
            )}
          </motion.div>
        </AnimatePresence>

        {errors.submit && <p role="alert" className="font-body text-sm mt-4" style={{ color: "#DC2626" }}>{errors.submit}</p>}

        {/* Nav buttons */}
        <div className="flex items-center justify-between mt-8">
          {step > 0 ? (
            <button onClick={() => go(-1)} className="btn-outline" style={{ padding: "11px 22px" }}>
              <ArrowLeft size={15} /> Back
            </button>
          ) : <div />}

          {step < STEPS.length - 1 ? (
            <button onClick={() => go(1)} className="btn-primary" style={{ padding: "11px 24px" }}>
              Continue <ArrowRight size={15} />
            </button>
          ) : (
            <button onClick={handleFinish} disabled={saving} className="btn-primary" style={{ padding: "11px 24px" }}>
              {saving ? <Loader2 size={16} className="animate-spin" /> : <>Submit Profile <ArrowRight size={15} /></>}
            </button>
          )}
        </div>
      </div>
    </OnboardingLayout>
  );
}

function StepCard({ tag, title, subtitle, children }: {
  tag: string; title: string; subtitle: string; children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <span className="section-tag">{tag}</span>
      <h2 className="font-display mt-4 mb-2" style={{ fontSize: "1.8rem", color: "var(--maroon)" }}>{title}</h2>
      <p className="font-body text-sm mb-6" style={{ color: "var(--text-muted)" }}>{subtitle}</p>
      {children}
    </div>
  );
}
