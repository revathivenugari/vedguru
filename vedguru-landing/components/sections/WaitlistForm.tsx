"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, CheckCircle2 } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  role: "student" | "guru";
};

export default function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ defaultValues: { role: "student" } });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Something went wrong. Please try again.");
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 16px",
    fontFamily: "var(--font-body)",
    fontSize: "15px",
    color: "var(--text-dark)",
    background: "#fff",
    border: "1.5px solid var(--border-gold)",
    borderRadius: "12px",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    fontWeight: 600,
    color: "var(--text-mid)",
    marginBottom: "6px",
  };

  const errorStyle = {
    fontFamily: "var(--font-body)",
    fontSize: "12px",
    color: "#DC2626",
    marginTop: "4px",
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10 flex flex-col items-center gap-4"
      >
        <CheckCircle2 size={56} style={{ color: "var(--saffron)" }} />
        <h3 className="font-display text-2xl" style={{ color: "var(--maroon)" }}>
          You&apos;re on the list!
        </h3>
        <p className="font-body text-base" style={{ color: "var(--text-muted)", maxWidth: "320px" }}>
          We&apos;ll reach out as soon as VedGuru is ready for you. Thank you for
          joining the community. 🙏
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {/* Role selector */}
      <div>
        <label style={labelStyle}>I want to join as</label>
        <div className="flex gap-3">
          {(["student", "guru"] as const).map((r) => (
            <label
              key={r}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 cursor-pointer font-body font-semibold text-sm transition-all duration-200"
              style={{
                borderColor: "var(--border-gold)",
                color: "var(--text-mid)",
              }}
            >
              <input
                type="radio"
                value={r}
                {...register("role")}
                className="sr-only"
              />
              {r === "student" ? "📖 Student" : "🧘 Guru"}
            </label>
          ))}
        </div>
      </div>

      {/* Name */}
      <div>
        <label style={labelStyle}>Full Name *</label>
        <input
          type="text"
          placeholder="Your name"
          style={inputStyle}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label style={labelStyle}>Email Address *</label>
        <input
          type="email"
          placeholder="you@example.com"
          style={inputStyle}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
          })}
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <label style={labelStyle}>WhatsApp / Phone (optional)</label>
        <input
          type="tel"
          placeholder="+91 98765 43210"
          style={inputStyle}
          {...register("phone")}
        />
      </div>

      {error && (
        <p style={{ ...errorStyle, textAlign: "center" }}>{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary justify-center w-full"
        style={{ fontSize: "16px", padding: "15px 24px", opacity: loading ? 0.7 : 1 }}
      >
        {loading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          <>
            Join the Waitlist <ArrowRight size={16} />
          </>
        )}
      </button>

      <p
        className="font-body text-xs text-center"
        style={{ color: "var(--text-muted)" }}
      >
        No spam. We&apos;ll only reach out when we&apos;re ready to onboard you.
      </p>
    </form>
  );
}
