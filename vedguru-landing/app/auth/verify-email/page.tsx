"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";

export default function VerifyEmailPage() {
  return (
    <AuthLayout
      panelTitle="Almost there,\nSeeker."
      panelSubtitle="One small step before your Vedic journey begins."
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center flex flex-col items-center gap-6"
      >
        {/* Icon */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
            border: "2px solid var(--border-gold)",
          }}
        >
          <Mail size={40} style={{ color: "var(--saffron)" }} />
        </div>

        <div>
          <h1
            className="font-display font-semibold mb-3"
            style={{ fontSize: "2rem", color: "var(--maroon)" }}
          >
            Check Your Email
          </h1>
          <p className="font-body text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            We&apos;ve sent a confirmation link to your email address. Click the
            link to verify your account and continue.
          </p>
        </div>

        {/* Steps */}
        <div
          className="w-full rounded-2xl p-5 text-left flex flex-col gap-3"
          style={{ background: "var(--gold-pale)", border: "1px solid var(--border-gold)" }}
        >
          {[
            "Open your email inbox",
            'Look for an email from "VedGuru"',
            'Click "Confirm Email"',
            "You'll be redirected to complete onboarding",
          ].map((step, i) => (
            <div key={step} className="flex items-start gap-3">
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                style={{ background: "var(--gold)", color: "#fff", fontFamily: "var(--font-body)" }}
              >
                {i + 1}
              </span>
              <p className="font-body text-sm" style={{ color: "var(--text-mid)" }}>
                {step}
              </p>
            </div>
          ))}
        </div>

        <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
          Didn&apos;t receive an email?{" "}
          <Link href="/auth/register" className="font-semibold" style={{ color: "var(--saffron)" }}>
            Try again
          </Link>{" "}
          or check your spam folder.
        </p>

        <Link
          href="/auth/login"
          className="flex items-center gap-2 font-body text-sm font-medium"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={14} /> Back to Sign In
        </Link>
      </motion.div>
    </AuthLayout>
  );
}
