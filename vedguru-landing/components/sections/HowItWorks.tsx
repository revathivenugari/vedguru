"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, Video, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: <UserPlus size={28} />,
    number: "01",
    title: "Sign Up",
    description:
      "Create your free account in minutes. Tell us your learning goals and preferred language.",
  },
  {
    icon: <Search size={28} />,
    number: "02",
    title: "Get Matched with a Guru",
    description:
      "Browse verified gurus filtered by specialization, experience, and availability.",
  },
  {
    icon: <Video size={28} />,
    number: "03",
    title: "Schedule & Join Video Call",
    description:
      "Book a session at your convenience. Join securely via our built-in video call platform.",
  },
  {
    icon: <TrendingUp size={28} />,
    number: "04",
    title: "Track Your Progress",
    description:
      "Follow a structured curriculum, earn milestones, and revisit session notes anytime.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 mandala-bg"
      style={{ background: "var(--ivory)" }}
    >
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Simple to Start</span>
          <h2 className="font-display mt-4 mb-4" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
            How VedGuru Works
          </h2>
          <div className="gold-divider mb-4" />
          <p className="font-body text-base max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            From first session to lifelong practice — a path designed for learners of all ages.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {steps.map((step, i) => (
            <motion.div key={step.number} variants={itemVariants} className="relative">
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-10 left-[calc(100%-8px)] w-full h-[2px] z-0"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--gold-light), transparent)",
                    width: "calc(100% - 60px)",
                    left: "calc(60px + 8px)",
                  }}
                />
              )}

              <div
                className="card p-6 h-full flex flex-col items-start gap-4 relative z-10"
                style={{ background: "#fff" }}
              >
                {/* Number + Icon */}
                <div className="flex items-center gap-3 w-full">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
                      border: "1px solid var(--border-gold)",
                      color: "var(--saffron)",
                    }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="font-display font-bold text-4xl leading-none"
                    style={{ color: "var(--border-gold)" }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3
                  className="font-display font-semibold text-xl"
                  style={{ color: "var(--maroon)" }}
                >
                  {step.title}
                </h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
