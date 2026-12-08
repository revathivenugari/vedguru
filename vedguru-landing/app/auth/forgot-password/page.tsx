"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import AuthInput from "@/components/ui/AuthInput";
import { sendPasswordReset } from "@/lib/supabase";

type ForgotForm = { email: string };

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm<ForgotForm>();

  const onSubmit = async ({ email }: ForgotForm) => {
    setServerError("");
    try {
      const { error } = await sendPasswordReset(email);
      if (error) throw error;
      setSent(true);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Unable to send the reset email.");
    }
  };

  return (
    <AuthLayout
      panelTitle="Reset Your\nPassword."
      panelSubtitle="We'll send a secure link to your email to set a new password."
    >
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {!sent ? (
          <>
            <div className="mb-8">
              <h1 className="font-display font-semibold mb-2" style={{ fontSize: "2rem", color: "var(--maroon)" }}>
                Forgot Password
              </h1>
              <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
                Enter your email and we&apos;ll send you a reset link.
              </p>
            </div>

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

              {serverError && (
                <div className="px-4 py-3 rounded-xl font-body text-sm"
                  style={{ background: "#FEF2F2", color: "#DC2626", border: "1px solid #FECACA" }}>
                  {serverError}
                </div>
              )}

              <button type="submit" disabled={isSubmitting} className="btn-primary justify-center w-full"
                style={{ fontSize: "15px", padding: "14px", opacity: isSubmitting ? 0.7 : 1 }}>
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : "Send Reset Link"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/auth/login" className="flex items-center justify-center gap-2 font-body text-sm"
                style={{ color: "var(--text-muted)" }}>
                <ArrowLeft size={14} /> Back to Sign In
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center flex flex-col items-center gap-6 py-6">
            <CheckCircle2 size={56} style={{ color: "var(--saffron)" }} />
            <div>
              <h2 className="font-display font-semibold text-2xl mb-2" style={{ color: "var(--maroon)" }}>
                Reset Link Sent
              </h2>
              <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Check your inbox at <strong>{getValues("email")}</strong>. The link expires in 1 hour.
              </p>
            </div>
            <Link href="/auth/login" className="flex items-center gap-2 font-body text-sm font-medium"
              style={{ color: "var(--saffron)" }}>
              <ArrowLeft size={14} /> Back to Sign In
            </Link>
          </div>
        )}
      </motion.div>
    </AuthLayout>
  );
}
