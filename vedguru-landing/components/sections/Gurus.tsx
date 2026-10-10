"use client";

import { motion } from "framer-motion";
import { Star, Award } from "lucide-react";

const gurus = [
  {
    emoji: "🧘",
    name: "Pandit Venkatesh Rao",
    location: "Tirupati, Andhra Pradesh",
    experience: "22 years",
    specialization: "Sandhyavandanam & Nitya Karma",
    rating: 4.9,
    students: 120,
    badge: "Top Guru",
  },
  {
    emoji: "📿",
    name: "Pt. Krishnamurthy Iyer",
    location: "Srirangam, Tamil Nadu",
    experience: "18 years",
    specialization: "Vedic Chanting & Rudram",
    rating: 4.8,
    students: 95,
    badge: "Verified",
  },
  {
    emoji: "🪔",
    name: "Pt. Subrahmanya Sharma",
    location: "Udupi, Karnataka",
    experience: "15 years",
    specialization: "Sanskrit & Stotras",
    rating: 4.9,
    students: 78,
    badge: "Verified",
  },
  {
    emoji: "🌺",
    name: "Pt. Ramakrishna Bhatt",
    location: "Pune, Maharashtra",
    experience: "25 years",
    specialization: "Daily Rituals & Puja Vidhi",
    rating: 5.0,
    students: 143,
    badge: "Senior Guru",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Gurus() {
  return (
    <section
      id="gurus"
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
          <span className="section-tag">Our Teachers</span>
          <h2
            className="font-display mt-4 mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
          >
            Meet Our Gurus
          </h2>
          <div className="gold-divider mb-4" />
          <p
            className="font-body text-base max-w-xl mx-auto"
            style={{ color: "var(--text-muted)" }}
          >
            Every guru on VedGuru is personally verified — screened for authenticity,
            lineage, and teaching ability.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {gurus.map((guru) => (
            <motion.div key={guru.name} variants={cardVariants}>
              <div className="card p-6 h-full flex flex-col items-center text-center gap-3">
                {/* Avatar */}
                <div className="relative">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-4xl border-4"
                    style={{
                      background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
                      borderColor: "var(--gold-light)",
                    }}
                  >
                    {guru.emoji}
                  </div>
                  {/* Badge */}
                  <span
                    className="absolute -bottom-1 -right-1 text-xs font-semibold font-body px-2 py-0.5 rounded-full border"
                    style={{
                      background: "var(--gold-pale)",
                      color: "var(--gold)",
                      borderColor: "var(--border-gold)",
                      fontSize: "10px",
                    }}
                  >
                    <Award size={9} className="inline mr-0.5" />
                    {guru.badge}
                  </span>
                </div>

                {/* Name */}
                <div>
                  <h3
                    className="font-display font-semibold text-lg leading-tight"
                    style={{ color: "var(--maroon)" }}
                  >
                    {guru.name}
                  </h3>
                  <p
                    className="font-body text-xs mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {guru.location}
                  </p>
                </div>

                {/* Specialization */}
                <p
                  className="font-body text-sm leading-snug"
                  style={{ color: "var(--text-mid)" }}
                >
                  {guru.specialization}
                </p>

                {/* Divider */}
                <div
                  className="w-10 h-px self-stretch"
                  style={{ background: "var(--border-gold)", margin: "2px auto" }}
                />

                {/* Stats */}
                <div className="flex items-center justify-center gap-4 w-full">
                  <div className="text-center">
                    <p
                      className="font-display font-bold text-xl"
                      style={{ color: "var(--saffron)" }}
                    >
                      {guru.experience}
                    </p>
                    <p
                      className="font-body text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Experience
                    </p>
                  </div>
                  <div
                    className="w-px h-8"
                    style={{ background: "var(--border-gold)" }}
                  />
                  <div className="text-center">
                    <p
                      className="font-display font-bold text-xl"
                      style={{ color: "var(--saffron)" }}
                    >
                      {guru.students}+
                    </p>
                    <p
                      className="font-body text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Students
                    </p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <span
                    className="font-body font-semibold text-sm"
                    style={{ color: "var(--text-dark)" }}
                  >
                    {guru.rating}
                  </span>
                  <span
                    className="font-body text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    rating
                  </span>
                </div>

                {/* CTA */}
                <a
                  href="#waitlist"
                  className="btn-primary w-full justify-center mt-auto"
                  style={{ padding: "10px 20px", fontSize: "13px" }}
                >
                  Book a Session
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
