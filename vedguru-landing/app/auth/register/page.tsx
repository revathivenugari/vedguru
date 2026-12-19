"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import AuthInput from "@/components/ui/AuthInput";
import { signUpWithEmail, type UserRole } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";

type RegisterForm = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const router      = useRouter();
  const searchParams = useSearchParams();
  const { refreshProfile } = useAuth();

  const queryRole = searchParams.get("role") as UserRole | null;
  const [role, setRole] = useState<UserRole>(queryRole === "guru" ? "guru" : "shishya");

  useEffect(() => {
    if (queryRole === "guru" || queryRole === "shishya") setRole(queryRole);
  }, [queryRole]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [serverError, setServerError]   = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();

  const password = watch("password");

  const onSubmit = async ({ fullName, email, password }: RegisterForm) => {
    setServerError("");
    try {
      const { data, error } = await signUpWithEmail(email, password, role, fullName);
      if (error) throw error;
      if (data.session) {
        await refreshProfile();
        router.replace(role === "guru" ? "/onboarding/guru" : "/onboarding/shishya");
      } else {
        router.replace(`/auth/verify-email?email=${encodeURIComponent(email.trim())}`);
      }
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Unable to create your account.");
    }
  };

  return (
    <AuthLayout
      panelTitle="Begin Your\nVedic Journey."
      panelSubtitle="Join hundreds of families learning authentic Vedic practices with verified gurus."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-7">
          <h1 className="font-display font-semibold mb-2" style={{ fontSize: "2rem", color: "var(--maroon)" }}>
            Create Account
          </h1>
          <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold" style={{ color: "var(--saffron)" }}>Sign in</Link>
          </p>
        </div>

        {/* Role selector */}
        <div className="mb-6">
          <p className="font-body text-sm font-semibold mb-3" style={{ color: "var(--text-mid)" }}>
            I want to join as
          </p>
          <div className="grid grid-cols-2 gap-3">
            {(["shishya", "guru"] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className="flex flex-col items-center gap-2 py-4 px-3 rounded-xl font-body font-semibold text-sm transition-all duration-200"
                style={{
                  border: `2px solid ${role === r ? "var(--saffron)" : "var(--border-gold)"}`,
                  background: role === r ? "var(--saffron-pale)" : "#fff",
                  color: role === r ? "var(--saffron)" : "var(--text-mid)",
                  cursor: "pointer",
                }}
              >
                <span className="text-2xl">{r === "shishya" ? "📖" : "🧘"}</span>
                <span>{r === "shishya" ? "Shishya (Student)" : "Guru (Teacher)"}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={role}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="font-body text-xs mt-2"
              style={{ color: "var(--text-muted)" }}
            >
              {role === "shishya"
                ? "Learn Sandhyavandanam & Vedic practices from verified gurus."
                : "Teach students and share your Vedic knowledge online."}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          <AuthInput
            label="Full Name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            error={errors.fullName?.message}
            {...register("fullName", { required: "Full name is required" })}
          />
          <AuthInput
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })}
          />

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="font-body text-sm font-semibold" style={{ color: "var(--text-mid)" }}>Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                className="w-full px-4 py-3 rounded-xl font-body text-sm outline-none pr-11"
                style={{
                  background: "#fff",
                  border: `1.5px solid ${errors.password ? "#DC2626" : "var(--border-gold)"}`,
                  color: "var(--text-dark)", fontFamily: "var(--font-body)",
                }}
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 8, message: "At least 8 characters" },
                })}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="font-body text-xs" style={{ color: "#DC2626" }}>{errors.password.message}</p>}
          </div>

          {/* Confirm password */}
          <div className="flex flex-col gap-1.5">
            <label className="font-body text-sm font-semibold" style={{ color: "var(--text-mid)" }}>Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your password"
                autoComplete="new-password"
                className="w-full px-4 py-3 rounded-xl font-body text-sm outline-none pr-11"
                style={{
                  background: "#fff",
                  border: `1.5px solid ${errors.confirmPassword ? "#DC2626" : "var(--border-gold)"}`,
                  color: "var(--text-dark)", fontFamily: "var(--font-body)",
                }}
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (v) => v === password || "Passwords do not match",
                })}
              />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.confirmPassword && <p className="font-body text-xs" style={{ color: "#DC2626" }}>{errors.confirmPassword.message}</p>}
          </div>

          {serverError && (
            <div className="px-4 py-3 rounded-xl font-body text-sm"
              style={{ background: "#FEF2F2", color: "#DC2626", border: "1px solid #FECACA" }}>
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary justify-center w-full mt-1"
            style={{ fontSize: "15px", padding: "14px", opacity: isSubmitting ? 0.7 : 1 }}
          >
            {isSubmitting
              ? <Loader2 size={18} className="animate-spin" />
              : <>Create Account <ArrowRight size={16} /></>}
          </button>

          <p className="font-body text-xs text-center" style={{ color: "var(--text-muted)" }}>
            By creating an account you agree to our{" "}
            <Link href="#" style={{ color: "var(--saffron)" }}>Terms</Link> and{" "}
            <Link href="#" style={{ color: "var(--saffron)" }}>Privacy Policy</Link>.
          </p>
        </form>
      </motion.div>
    </AuthLayout>
  );
}
