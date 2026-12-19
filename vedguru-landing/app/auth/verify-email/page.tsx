"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { resendSignupConfirmation } from "@/lib/supabase";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function resendEmail() {
    if (!email) {
      setError("Please return to registration and enter your email address.");
      return;
    }
    setSending(true);
    setMessage("");
    setError("");
    try {
      const { error: resendError } = await resendSignupConfirmation(email);
      if (resendError) throw resendError;
      setMessage("If this account is awaiting confirmation, a new verification email has been requested. Check your inbox and spam folder.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to resend confirmation email.");
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthLayout panelTitle="Almost there,\nSeeker." panelSubtitle="One small step before your Vedic journey begins.">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full"
          style={{ background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))", border: "2px solid var(--border-gold)" }}>
          <Mail size={40} style={{ color: "var(--saffron)" }} />
        </div>
        <div>
          <h1 className="mb-3 font-display text-3xl font-semibold" style={{ color: "var(--maroon)" }}>Check Your Email</h1>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            We requested an account confirmation link{email ? <> for <strong>{email}</strong></> : ""}. Open the email and click the confirmation link to continue.
          </p>
        </div>
        <div className="w-full rounded-2xl p-5 text-left" style={{ background: "var(--gold-pale)", border: "1px solid var(--border-gold)" }}>
          {["Check your inbox and spam / junk folder", "Look for the email from your Supabase / VedGuru sender", "Click the confirmation link", "You will return to VedGuru to complete your application"].map((step, i) => (
            <div key={step} className="mb-3 flex items-start gap-3 last:mb-0">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold" style={{ background: "var(--gold)", color: "#fff" }}>{i + 1}</span>
              <p className="text-sm" style={{ color: "var(--text-mid)" }}>{step}</p>
            </div>
          ))}
        </div>
        {message && <p role="status" className="flex items-start gap-2 rounded-xl bg-green-50 p-3 text-left text-sm text-green-800"><CheckCircle2 size={17} className="shrink-0" />{message}</p>}
        {error && <p role="alert" className="w-full rounded-xl bg-red-50 p-3 text-left text-sm text-red-700">{error}</p>}
        <button type="button" onClick={resendEmail} disabled={sending || !email}
          className="btn-primary w-full justify-center" style={{ padding: "13px 18px", opacity: sending || !email ? 0.65 : 1 }}>
          {sending ? <Loader2 size={17} className="animate-spin" /> : "Resend confirmation email"}
        </button>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>If the email still does not arrive, check your Supabase Auth email settings and SMTP delivery logs.</p>
        <Link href="/auth/login" className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--text-muted)" }}><ArrowLeft size={14} /> Back to Sign In</Link>
      </motion.div>
    </AuthLayout>
  );
}
