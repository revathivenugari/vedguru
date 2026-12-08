"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { updatePassword } from "@/lib/supabase";

type ResetForm = { password: string; confirmPassword: string };

export default function ResetPasswordPage() {
  const router = useRouter();
  const [showPw, setShowPw]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<ResetForm>();
  const password = watch("password");

  const onSubmit = async ({ password }: ResetForm) => {
    setServerError("");
    try {
      const { error } = await updatePassword(password);
      if (error) throw error;
      router.replace("/auth/login?reset=success");
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Unable to update password.");
    }
  };

  return (
    <AuthLayout panelTitle="Set a New\nPassword." panelSubtitle="Choose a strong password to protect your VedGuru account.">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="mb-8">
          <h1 className="font-display font-semibold mb-2" style={{ fontSize: "2rem", color: "var(--maroon)" }}>
            New Password
          </h1>
          <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
            Your new password must be at least 8 characters.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          {/* Password field */}
          {[
            { id: "password", label: "New Password", show: showPw, toggle: () => setShowPw(!showPw), reg: register("password", { required: "Password is required", minLength: { value: 8, message: "At least 8 characters" } }), err: errors.password },
            { id: "confirmPassword", label: "Confirm Password", show: showConfirm, toggle: () => setShowConfirm(!showConfirm), reg: register("confirmPassword", { required: "Please confirm", validate: (v) => v === password || "Passwords do not match" }), err: errors.confirmPassword },
          ].map(({ id, label, show, toggle, reg, err }) => (
            <div key={id} className="flex flex-col gap-1.5">
              <label className="font-body text-sm font-semibold" style={{ color: "var(--text-mid)" }}>{label}</label>
              <div className="relative">
                <input id={id} type={show ? "text" : "password"} placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl font-body text-sm outline-none pr-11"
                  style={{ background: "#fff", border: `1.5px solid ${err ? "#DC2626" : "var(--border-gold)"}`, color: "var(--text-dark)", fontFamily: "var(--font-body)" }}
                  {...reg} />
                <button type="button" onClick={toggle} className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {err && <p className="font-body text-xs" style={{ color: "#DC2626" }}>{err.message}</p>}
            </div>
          ))}

          {serverError && (
            <div className="px-4 py-3 rounded-xl font-body text-sm"
              style={{ background: "#FEF2F2", color: "#DC2626", border: "1px solid #FECACA" }}>
              {serverError}
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="btn-primary justify-center w-full"
            style={{ fontSize: "15px", padding: "14px", opacity: isSubmitting ? 0.7 : 1 }}>
            {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : "Update Password"}
          </button>
        </form>
      </motion.div>
    </AuthLayout>
  );
}
