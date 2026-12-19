"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import OnboardingLayout from "@/components/OnboardingLayout";
import AuthInput from "@/components/ui/AuthInput";

const STEPS = [
  { label: "Personal Info" },
  { label: "Learning Goal" },
  { label: "Skill Level" },
  { label: "Preferences" },
];

const GOALS = [
  { id: "sandhyavandanam", icon: "🌅", title: "Sandhyavandanam", desc: "Morning, noon & evening ritual" },
  { id: "sanskrit",        icon: "🔤", title: "Sanskrit",         desc: "Pronunciation & grammar basics" },
  { id: "daily_rituals",   icon: "🪔", title: "Daily Rituals",    desc: "Home puja & nityakarma" },
  { id: "mantras",         icon: "🎵", title: "Mantra Chanting",  desc: "Gayatri, Rudram, Vishnu Sahasranama" },
  { id: "scriptures",      icon: "📜", title: "Vedic Scriptures", desc: "Understanding Upanishads & Sutras" },
  { id: "general",         icon: "🙏", title: "General Vedic",    desc: "Overall Vedic lifestyle & values" },
];

const LEVELS = [
  { id: "beginner",      icon: "🌱", title: "Complete Beginner",   desc: "I have never done this before" },
  { id: "some_exposure", icon: "🌿", title: "Some Exposure",       desc: "I know the basics but need guidance" },
  { id: "practiced",     icon: "🌳", title: "Practiced",           desc: "I do this but want to improve" },
];

const LANGUAGES = ["Tamil", "Telugu", "Kannada", "Sanskrit", "Hindi", "English", "Malayalam", "Marathi"];

const PREFS = [
  { id: "any",        icon: "🔀", title: "Any Available Guru",    desc: "Match me with the best available" },
  { id: "senior",     icon: "🧓", title: "Senior Guru (15+ yrs)", desc: "Highly experienced, traditional" },
  { id: "modern",     icon: "💻", title: "Tech-Comfortable Guru", desc: "Good with online tools & flexible timing" },
  { id: "same_region",icon: "🗺️", title: "Same Region / Dialect", desc: "Shares my regional tradition" },
];

const slide = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit:   { opacity: 0, x: -40 },
};

export default function ShishyaOnboardingPage() {
  const router = useRouter();
  const [step, setStep]       = useState(0);
  const [saving, setSaving]   = useState(false);
  const [direction, setDir]   = useState(1);

  // Form data
  const [name, setName]         = useState("");
  const [age, setAge]           = useState("");
  const [location, setLocation] = useState("");
  const [language, setLanguage] = useState("Tamil");
  const [goals, setGoals]       = useState<string[]>([]);
  const [level, setLevel]       = useState("");
  const [pref, setPref]         = useState("");
  const [errors, setErrors]     = useState<Record<string, string>>({});

  const go = (dir: 1 | -1) => {
    if (dir === 1) {
      const errs = validate();
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }
    setErrors({});
    setDir(dir);
    setStep((s) => s + dir);
  };

  const validate = (): Record<string, string> => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!name.trim())     e.name     = "Name is required";
      if (!location.trim()) e.location = "Location is required";
    }
    if (step === 1 && goals.length === 0) e.goals = "Pick at least one goal";
    if (step === 2 && !level)             e.level = "Please select your level";
    if (step === 3 && !pref)              e.pref  = "Please select a preference";
    return e;
  };

  const toggleGoal = (id: string) =>
    setGoals((g) => g.includes(id) ? g.filter((x) => x !== id) : [...g, id]);

  const handleFinish = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      const response = await fetch("/api/onboarding/shishya", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age: age ? parseInt(age) : null, location, language, goals, level, guruPreference: pref }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Unable to save your profile.");
      router.replace("/dashboard/shishya");
    } catch (error) {
      setErrors({ submit: error instanceof Error ? error.message : "Unable to save your profile." });
      setSaving(false);
    }
  };

  return (
    <OnboardingLayout steps={STEPS} currentStep={step} role="shishya">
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
              <StepCard
                tag="Step 1 of 4"
                title="Tell us about yourself"
                subtitle="This helps us personalise your learning experience."
              >
                <div className="flex flex-col gap-4">
                  <AuthInput label="Full Name" type="text" placeholder="Your name"
                    value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
                  <AuthInput label="Age (optional)" type="number" placeholder="e.g. 25"
                    value={age} onChange={(e) => setAge(e.target.value)} />
                  <AuthInput label="City / Location" type="text" placeholder="e.g. Bengaluru"
                    value={location} onChange={(e) => setLocation(e.target.value)} error={errors.location} />
                  <div className="flex flex-col gap-1.5">
                    <label className="font-body text-sm font-semibold" style={{ color: "var(--text-mid)" }}>
                      Preferred Language for Sessions
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {LANGUAGES.map((l) => (
                        <button key={l} type="button" onClick={() => setLanguage(l)}
                          className="px-3 py-1.5 rounded-full font-body text-sm font-medium transition-all duration-200"
                          style={{
                            background: language === l ? "var(--saffron)" : "#fff",
                            color: language === l ? "#fff" : "var(--text-mid)",
                            border: `1.5px solid ${language === l ? "var(--saffron)" : "var(--border-gold)"}`,
                            cursor: "pointer",
                          }}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </StepCard>
            )}

            {/* ── Step 1: Learning Goal ── */}
            {step === 1 && (
              <StepCard tag="Step 2 of 4" title="What do you want to learn?"
                subtitle="Select all that apply. You can add more later.">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {GOALS.map((g) => {
                    const active = goals.includes(g.id);
                    return (
                      <button key={g.id} type="button" onClick={() => toggleGoal(g.id)}
                        className="flex items-start gap-3 p-4 rounded-xl text-left transition-all duration-200"
                        style={{
                          background: active ? "var(--saffron-pale)" : "#fff",
                          border: `2px solid ${active ? "var(--saffron)" : "var(--border-gold)"}`,
                          cursor: "pointer",
                        }}>
                        <span className="text-2xl flex-shrink-0">{g.icon}</span>
                        <div>
                          <p className="font-body font-semibold text-sm" style={{ color: active ? "var(--saffron)" : "var(--text-dark)" }}>{g.title}</p>
                          <p className="font-body text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{g.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.goals && <p className="font-body text-xs mt-2" style={{ color: "#DC2626" }}>{errors.goals}</p>}
              </StepCard>
            )}

            {/* ── Step 2: Skill Level ── */}
            {step === 2 && (
              <StepCard tag="Step 3 of 4" title="What's your current level?"
                subtitle="Be honest — your guru will start from exactly where you are.">
                <div className="flex flex-col gap-3">
                  {LEVELS.map((l) => {
                    const active = level === l.id;
                    return (
                      <button key={l.id} type="button" onClick={() => setLevel(l.id)}
                        className="flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200"
                        style={{
                          background: active ? "var(--saffron-pale)" : "#fff",
                          border: `2px solid ${active ? "var(--saffron)" : "var(--border-gold)"}`,
                          cursor: "pointer",
                        }}>
                        <span className="text-3xl">{l.icon}</span>
                        <div>
                          <p className="font-body font-semibold text-sm" style={{ color: active ? "var(--saffron)" : "var(--text-dark)" }}>{l.title}</p>
                          <p className="font-body text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{l.desc}</p>
                        </div>
                        <div className="ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                          style={{ borderColor: active ? "var(--saffron)" : "var(--border-gold)" }}>
                          {active && <div className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--saffron)" }} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.level && <p className="font-body text-xs mt-2" style={{ color: "#DC2626" }}>{errors.level}</p>}
              </StepCard>
            )}

            {/* ── Step 3: Guru Preference ── */}
            {step === 3 && (
              <StepCard tag="Step 4 of 4" title="What kind of guru do you prefer?"
                subtitle="We'll use this to find the best match for you.">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PREFS.map((p) => {
                    const active = pref === p.id;
                    return (
                      <button key={p.id} type="button" onClick={() => setPref(p.id)}
                        className="flex items-start gap-3 p-4 rounded-xl text-left transition-all duration-200"
                        style={{
                          background: active ? "var(--saffron-pale)" : "#fff",
                          border: `2px solid ${active ? "var(--saffron)" : "var(--border-gold)"}`,
                          cursor: "pointer",
                        }}>
                        <span className="text-2xl flex-shrink-0">{p.icon}</span>
                        <div>
                          <p className="font-body font-semibold text-sm" style={{ color: active ? "var(--saffron)" : "var(--text-dark)" }}>{p.title}</p>
                          <p className="font-body text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{p.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.pref && <p className="font-body text-xs mt-2" style={{ color: "#DC2626" }}>{errors.pref}</p>}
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
              {saving ? <Loader2 size={16} className="animate-spin" /> : <>Complete Setup <ArrowRight size={15} /></>}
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
