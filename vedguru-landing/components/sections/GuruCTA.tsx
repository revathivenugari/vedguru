"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

const benefits = [
  "Teach students who genuinely want to learn",
  "Flexible schedule — set your own availability",
  "Earn from every session you conduct",
  "Grow your reach beyond your local community",
  "Full verification and onboarding support",
];

export default function GuruCTA() {
  return (
    <section
      id="guru-cta"
      className="py-20 md:py-28 mandala-bg relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, var(--maroon) 0%, #4A1010 100%)",
      }}
    >
      {/* Decorative glow */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, var(--gold-light), transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-60 h-60 rounded-full pointer-events-none opacity-15"
        style={{
          background: "radial-gradient(circle, var(--saffron-light), transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-5 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className="section-tag"
              style={{
                background: "rgba(201,148,26,0.2)",
                color: "var(--gold-light)",
                borderColor: "rgba(201,148,26,0.3)",
              }}
            >
              For Gurus
            </span>
            <h2
              className="font-display mt-5 mb-5 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              Share Your Knowledge.
              <br />
              <span style={{ color: "var(--gold-light)" }}>
                Reach Thousands of Students.
              </span>
            </h2>
            <p
              className="font-body text-base leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              If you are a trained Vedic scholar or experienced practitioner,
              VedGuru gives you a platform to teach authentically — with the tools,
              students, and support you need.
            </p>
            <a href="#waitlist" className="btn-primary" style={{ background: "linear-gradient(135deg, var(--gold), var(--gold-light))", color: "var(--maroon)" }}>
              Become a Guru Today
              <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Right: Benefits list */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            {benefits.map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.2 + i * 0.08 }}
                className="flex items-start gap-3"
              >
                <CheckCircle
                  size={20}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "var(--gold-light)" }}
                />
                <span
                  className="font-body text-base"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  {b}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
