"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, ShieldCheck, Users, Star } from "lucide-react";

const stats = [
  { icon: <Users size={14} />, value: "500+", label: "Students Taught" },
  { icon: <ShieldCheck size={14} />, value: "Verified", label: "Gurus Only" },
  { icon: <Star size={14} />, value: "5000+", label: "Years of Tradition" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 pb-16"
      style={{ background: "linear-gradient(160deg, var(--cream) 0%, var(--ivory) 50%, var(--saffron-pale) 100%)" }}
    >
      {/* Background decorative circles */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--gold-light), transparent 70%)" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--saffron-light), transparent 70%)" }}
      />

      {/* Mandala motif top-right */}
      <svg
        className="absolute top-16 right-0 opacity-10 pointer-events-none hidden md:block"
        width="320"
        height="320"
        viewBox="0 0 320 320"
        fill="none"
      >
        {[140, 110, 80, 50, 20].map((r, i) => (
          <circle
            key={i}
            cx="160"
            cy="160"
            r={r}
            stroke="var(--gold)"
            strokeWidth="0.8"
            strokeDasharray={i % 2 === 0 ? "6 8" : "3 10"}
          />
        ))}
        <path
          d="M160 20 L172 148 L300 160 L172 172 L160 300 L148 172 L20 160 L148 148 Z"
          stroke="var(--gold)"
          strokeWidth="0.8"
          fill="none"
        />
        <path
          d="M160 60 L168 152 L260 160 L168 168 L160 260 L152 168 L60 160 L152 152 Z"
          stroke="var(--saffron)"
          strokeWidth="0.6"
          fill="none"
        />
      </svg>

      <div className="max-w-6xl mx-auto px-5 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div>
            {/* Tag */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
            >
              <span className="section-tag">🪔 Sacred Learning, Reimagined</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-display mt-5 mb-5"
              style={{
                fontSize: "clamp(2.2rem, 5.5vw, 3.8rem)",
                color: "var(--maroon)",
                lineHeight: 1.15,
              }}
            >
              Learn Sandhyavandanam
              <span style={{ color: "var(--saffron)" }}> the Traditional Way,</span>{" "}
              Guided by Real Gurus.
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-body text-lg mb-8 leading-relaxed"
              style={{ color: "var(--text-mid)", maxWidth: "480px" }}
            >
              Live 1-on-1 video sessions with verified Vedic gurus — learn
              Sandhyavandanam, Sanskrit, and daily rituals from the comfort of
              your home, at your own pace.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-3 mb-10"
            >
              <a href="/auth/register?role=shishya" className="btn-primary text-base">
                Join as Student
                <ArrowRight size={16} />
              </a>
              <a href="/auth/register?role=guru" className="btn-outline text-base">
                <Play size={15} fill="currentColor" />
                Become a Guru
              </a>
            </motion.div>

            {/* Stat badges */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-3"
            >
              {stats.map((s) => (
                <div key={s.label} className="stat-badge">
                  <span style={{ color: "var(--gold)" }}>{s.icon}</span>
                  <span>
                    <strong>{s.value}</strong> {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            d="M0 30 C360 60 1080 0 1440 30 L1440 60 L0 60 Z"
            fill="var(--warm-white)"
          />
        </svg>
      </div>
    </section>
  );
}

function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[420px]">
      {/* Main card — video call mockup */}
      <div
        className="card p-5 w-full"
        style={{ background: "#fff", boxShadow: "0 12px 48px rgba(74,55,40,0.14)" }}
      >
        {/* Video call header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ background: "var(--saffron)" }}
            />
            <span className="font-body text-xs font-semibold" style={{ color: "var(--text-mid)" }}>
              Live Session · Sandhyavandanam
            </span>
          </div>
          <span
            className="text-xs font-body px-2 py-0.5 rounded-full"
            style={{ background: "var(--gold-pale)", color: "var(--gold)" }}
          >
            HD
          </span>
        </div>

        {/* Guru video tile */}
        <div
          className="rounded-xl w-full aspect-video flex flex-col items-center justify-center relative overflow-hidden mb-4"
          style={{ background: "linear-gradient(135deg, var(--maroon) 0%, #4A1010 100%)" }}
        >
          {/* Subtle mandala in bg */}
          <svg
            className="absolute inset-0 w-full h-full opacity-10"
            viewBox="0 0 400 225"
            fill="none"
          >
            {[80, 60, 40].map((r, i) => (
              <circle
                key={i}
                cx="200"
                cy="112"
                r={r}
                stroke="#C9941A"
                strokeWidth="0.6"
                strokeDasharray="4 6"
              />
            ))}
          </svg>

          {/* Guru avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-2 relative z-10 border-4"
            style={{
              background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
              borderColor: "var(--gold)",
            }}
          >
            <span className="font-display text-3xl" style={{ color: "var(--maroon)" }}>
              🙏
            </span>
          </div>
          <p className="font-display text-base font-semibold relative z-10" style={{ color: "#fff" }}>
            Pandit Venkatesh Rao
          </p>
          <p className="font-body text-xs relative z-10 opacity-80" style={{ color: "var(--gold-light)" }}>
            Vedic Scholar · 22 yrs exp
          </p>

          {/* Live indicator */}
          <div
            className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-full z-10"
            style={{ background: "rgba(0,0,0,0.5)" }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#E8640C" }}
            />
            <span className="text-white text-xs font-semibold">LIVE</span>
          </div>
        </div>

        {/* Student tile row */}
        <div className="flex gap-3 items-center">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "var(--saffron-pale)", border: "1px solid var(--border-gold)" }}
          >
            <span className="text-xl">👤</span>
          </div>
          <div className="flex-1">
            <p className="font-body text-xs font-semibold" style={{ color: "var(--text-dark)" }}>
              Arjun (Student)
            </p>
            <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
              Following along · Day 3 of 12
            </p>
          </div>
          <div
            className="text-xs font-semibold px-2 py-1 rounded-full"
            style={{ background: "#E6FAF0", color: "#16A34A" }}
          >
            On track ✓
          </div>
        </div>
      </div>

      {/* Floating diya badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="absolute -top-5 -left-5 stat-badge shadow-lg"
        style={{ background: "#fff" }}
      >
        <span className="text-lg">🪔</span>
        <span className="text-xs font-semibold" style={{ color: "var(--maroon)" }}>
          Sacred Knowledge
        </span>
      </motion.div>

      {/* Floating review badge */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
        className="absolute -bottom-4 -right-4 stat-badge shadow-lg"
        style={{ background: "#fff" }}
      >
        <span style={{ color: "#F59E0B" }}>★★★★★</span>
        <span className="text-xs font-semibold" style={{ color: "var(--text-mid)" }}>
          Trusted by 500+ families
        </span>
      </motion.div>
    </div>
  );
}
