"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import AuthInput from "@/components/ui/AuthInput";
import { signInWithEmail, signInWithGoogle, getMyProfile } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";

type LoginForm = { email: string; password: string };

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const { refreshProfile } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError]   = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  const onSubmit = async ({ email, password }: LoginForm) => {
    setServerError("");
    try {
      const { error } = await signInWithEmail(email, password);
      if (error) throw error;
      await refreshProfile();
      const profile = await getMyProfile();
      if (!profile || (profile.role !== "guru" && profile.role !== "shishya")) {
        setServerError("Your account profile is not ready. Please contact support.");
        return;
      }
      const fallback = profile.onboarding_complete ? "/dashboard/" + profile.role : "/onboarding/" + profile.role;
      const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
      router.replace(safeNext);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Unable to sign in. Please try again.");
    }
  };

  return (
    <AuthLayout
      panelTitle="Welcome back,\nSeeker."
      panelSubtitle="Continue your journey into Vedic learning with your guru."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1
            className="font-display font-semibold mb-2"
            style={{ fontSize: "2rem", color: "var(--maroon)" }}
          >
            Sign In
          </h1>
          <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
            New to VedGuru?{" "}
            <Link href="/auth/register" className="font-semibold" style={{ color: "var(--saffron)" }}>
              Create an account
            </Link>
          </p>
        </div>

        {/* Test account hint */}
        <div
          className="rounded-xl p-4 mb-6 text-sm font-body"
          style={{ background: "var(--gold-pale)", border: "1px solid var(--border-gold)" }}
        >
          <p className="font-semibold mb-2" style={{ color: "var(--gold)" }}>🧪 Test Accounts</p>
          <div className="flex flex-col gap-1" style={{ color: "var(--text-mid)" }}>
            <p>🧘 <strong>Guru:</strong> guru@vedguru.test / Guru@1234</p>
            <p>📖 <strong>Student:</strong> shishya@vedguru.test / Shishya@1234</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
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

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="font-body text-sm font-semibold"
                style={{ color: "var(--text-mid)" }}
              >
                Password
              </label>
              <Link
                href="/auth/forgot-password"
                className="font-body text-xs font-medium"
                style={{ color: "var(--saffron)" }}
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-xl font-body text-sm outline-none transition-all duration-200 pr-11"
                style={{
                  background: "#fff",
                  border: `1.5px solid ${errors.password ? "#DC2626" : "var(--border-gold)"}`,
                  color: "var(--text-dark)",
                  fontFamily: "var(--font-body)",
                }}
                {...register("password", { required: "Password is required" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="font-body text-xs" style={{ color: "#DC2626" }}>{errors.password.message}</p>
            )}
          </div>

          {serverError && (
            <div
              className="px-4 py-3 rounded-xl font-body text-sm"
              style={{ background: "#FEF2F2", color: "#DC2626", border: "1px solid #FECACA" }}
            >
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary justify-center w-full"
            style={{ fontSize: "15px", padding: "14px", opacity: isSubmitting ? 0.7 : 1 }}
          >
            {isSubmitting ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <>Sign In <ArrowRight size={16} /></>
            )}
          </button>
        </form>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full mt-4 rounded-xl font-body text-sm font-semibold"
          style={{ padding: "13px", background: "#fff", color: "var(--text-mid)", border: "1.5px solid var(--border-gold)" }}
        >
          Continue with Google (Student)
        </button>

        <p className="font-body text-sm text-center mt-6" style={{ color: "var(--text-muted)" }}>
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="font-semibold" style={{ color: "var(--saffron)" }}>
            Sign up free
          </Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
}
