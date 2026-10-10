"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";
import { type ReactNode } from "react";

type AuthLayoutProps = {
  children: ReactNode;
  /** Shown below the logo on the decorative left panel */
  panelTitle?: string;
  panelSubtitle?: string;
  /** Quote shown at bottom of left panel */
  quote?: string;
  quoteAuthor?: string;
};

export default function AuthLayout({
  children,
  panelTitle = "Sacred Knowledge,\nMade Accessible.",
  panelSubtitle = "Live 1-on-1 Vedic learning with verified gurus — from anywhere in the world.",
  quote = "ॐ असतो मा सद्गमय। तमसो मा ज्योतिर्गमय।",
  quoteAuthor = "Bṛhadāraṇyaka Upaniṣad 1.3.28",
}: AuthLayoutProps) {
  return (
    <div
      className="min-h-screen flex"
      style={{ background: "var(--warm-white)" }}
    >
      {/* ── Left decorative panel (hidden on mobile) ───────────────── */}
      <div
        className="hidden lg:flex lg:w-[46%] flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(160deg, var(--maroon) 0%, #2D0A0A 100%)",
        }}
      >
        {/* Mandala rings */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none"
          width="560"
          height="560"
          viewBox="0 0 560 560"
          fill="none"
        >
          {[240, 200, 160, 120, 80, 40].map((r, i) => (
            <circle
              key={i}
              cx="280"
              cy="280"
              r={r}
              stroke="#C9941A"
              strokeWidth="0.8"
              strokeDasharray={i % 2 === 0 ? "6 10" : "3 12"}
            />
          ))}
          <path
            d="M280 40 L294 266 L520 280 L294 294 L280 520 L266 294 L40 280 L266 266 Z"
            stroke="#C9941A"
            strokeWidth="0.8"
            fill="none"
          />
          <path
            d="M280 100 L291 269 L460 280 L291 291 L280 460 L269 291 L100 280 L269 269 Z"
            stroke="#E5B93C"
            strokeWidth="0.6"
            fill="none"
          />
        </svg>

        {/* Gold glow top-right */}
        <div
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(229,185,60,0.2), transparent 70%)",
          }}
        />

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 no-underline z-10">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--saffron), var(--gold))",
            }}
          >
            <BookOpen size={20} color="#fff" strokeWidth={2.5} />
          </div>
          <span
            className="font-display font-bold text-2xl"
            style={{ color: "#fff" }}
          >
            VedGuru
          </span>
        </Link>

        {/* Centre text */}
        <div className="z-10">
          <div
            className="w-12 h-0.5 mb-8"
            style={{
              background:
                "linear-gradient(90deg, var(--gold), transparent)",
            }}
          />
          <h2
            className="font-display font-semibold mb-4 whitespace-pre-line"
            style={{
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              color: "#fff",
              lineHeight: 1.2,
            }}
          >
            {panelTitle}
          </h2>
          <p
            className="font-body text-base leading-relaxed"
            style={{ color: "rgba(255,255,255,0.65)", maxWidth: "320px" }}
          >
            {panelSubtitle}
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 mt-8">
            {[
              { icon: "🛡️", text: "Verified Gurus" },
              { icon: "👨‍👩‍👦", text: "500+ Families" },
              { icon: "🎥", text: "Live 1-on-1 Sessions" },
            ].map((b) => (
              <div
                key={b.text}
                className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-body font-medium"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(201,148,26,0.3)",
                }}
              >
                <span>{b.icon}</span>
                {b.text}
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div
          className="z-10 border-l-2 pl-5"
          style={{ borderColor: "var(--gold)" }}
        >
          <p
            className="font-display italic text-lg mb-1"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            {quote}
          </p>
          <p
            className="font-body text-xs"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            — {quoteAuthor}
          </p>
        </div>
      </div>

      {/* ── Right form panel ───────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile logo */}
        <div
          className="lg:hidden flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "var(--border-gold)" }}
        >
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--saffron), var(--gold))",
              }}
            >
              <BookOpen size={16} color="#fff" strokeWidth={2.5} />
            </div>
            <span
              className="font-display font-bold text-xl"
              style={{ color: "var(--maroon)" }}
            >
              VedGuru
            </span>
          </Link>
          <Link
            href="/"
            className="font-body text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            ← Back to home
          </Link>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 flex items-center justify-center px-5 py-10 overflow-y-auto">
          <div className="w-full max-w-[440px]">{children}</div>
        </div>
      </div>
    </div>
  );
}
