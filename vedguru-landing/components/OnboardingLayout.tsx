"use client";

import Link from "next/link";
import { BookOpen, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

type Step = { label: string };

type OnboardingLayoutProps = {
  children: ReactNode;
  steps: Step[];
  currentStep: number; // 0-indexed
  role: "guru" | "shishya";
};

export default function OnboardingLayout({
  children,
  steps,
  currentStep,
  role,
}: OnboardingLayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--warm-white)" }}
    >
      {/* Top bar */}
      <header
        className="flex items-center justify-between px-5 md:px-10 py-4 border-b"
        style={{ borderColor: "var(--border-gold)", background: "#fff" }}
      >
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--saffron), var(--gold))",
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

        {/* Role badge */}
        <span
          className="font-body text-xs font-semibold px-3 py-1.5 rounded-full"
          style={{
            background: role === "guru" ? "var(--maroon)" : "var(--saffron-pale)",
            color: role === "guru" ? "#fff" : "var(--saffron)",
            border: `1px solid ${role === "guru" ? "var(--maroon)" : "var(--border-gold)"}`,
          }}
        >
          {role === "guru" ? "🧘 Setting up as Guru" : "📖 Setting up as Student"}
        </span>
      </header>

      <div className="flex-1 flex flex-col md:flex-row max-w-5xl mx-auto w-full px-5 md:px-10 py-8 gap-8">
        {/* Sidebar step tracker */}
        <aside className="md:w-56 flex-shrink-0">
          <p
            className="font-body text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ color: "var(--text-muted)" }}
          >
            Setup Progress
          </p>
          <div className="flex flex-row md:flex-col gap-3 md:gap-0">
            {steps.map((step, i) => {
              const done    = i < currentStep;
              const active  = i === currentStep;
              return (
                <div key={step.label} className="flex items-start gap-3 md:pb-6 relative">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div
                      className="hidden md:block absolute left-4 top-8 w-0.5 h-full -translate-x-1/2"
                      style={{
                        background: done ? "var(--saffron)" : "var(--border-gold)",
                      }}
                    />
                  )}
                  {/* Circle */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 text-sm font-bold font-body"
                    style={{
                      background: done
                        ? "var(--saffron)"
                        : active
                        ? "var(--maroon)"
                        : "#fff",
                      border: `2px solid ${
                        done
                          ? "var(--saffron)"
                          : active
                          ? "var(--maroon)"
                          : "var(--border-gold)"
                      }`,
                      color: done || active ? "#fff" : "var(--text-muted)",
                    }}
                  >
                    {done ? <CheckCircle2 size={16} /> : i + 1}
                  </div>
                  {/* Label — hidden on mobile */}
                  <div className="hidden md:block pt-0.5">
                    <p
                      className="font-body text-sm font-semibold leading-tight"
                      style={{
                        color: active
                          ? "var(--maroon)"
                          : done
                          ? "var(--saffron)"
                          : "var(--text-muted)",
                      }}
                    >
                      {step.label}
                    </p>
                    <p
                      className="font-body text-xs mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Step {i + 1} of {steps.length}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
