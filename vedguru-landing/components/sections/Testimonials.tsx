"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    emoji: "👨‍👩‍👦",
    name: "Ramesh & Savitha Iyer",
    role: "Parents of Arjun, age 12",
    location: "Bengaluru",
    rating: 5,
    quote:
      "Our son had never done Sandhyavandanam before. Within 3 weeks of sessions with Pandit Venkatesh, he can now do it independently every morning. The guru was incredibly patient and explained every step with meaning — not just ritual.",
  },
  {
    emoji: "👨",
    name: "Karthik Subramaniam",
    role: "Software Engineer, age 32",
    location: "Hyderabad",
    rating: 5,
    quote:
      "I grew up without learning these practices properly. VedGuru helped me reconnect with my roots at my own pace. The live sessions felt personal and the guru never made me feel behind. Highly recommend for anyone wanting to learn authentically.",
  },
  {
    emoji: "👵",
    name: "Saraswathi Krishnan",
    role: "Retired Teacher, age 62",
    location: "Chennai",
    rating: 5,
    quote:
      "I wanted to properly learn the mantras I'd been reciting for decades without fully understanding them. The Sanskrit pronunciation course was a revelation. The guru was respectful and adjusted the pace perfectly for me.",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Testimonials() {
  return (
    <section
      className="py-20 md:py-28"
      style={{ background: "var(--warm-white)" }}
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
          <span className="section-tag">Student Stories</span>
          <h2
            className="font-display mt-4 mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
          >
            What Families Are Saying
          </h2>
          <div className="gold-divider mb-4" />
          <p
            className="font-body text-base max-w-xl mx-auto"
            style={{ color: "var(--text-muted)" }}
          >
            Real experiences from students and parents across India.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={cardVariants}>
              <div
                className="card p-7 h-full flex flex-col gap-5"
                style={{
                  background: "linear-gradient(160deg, #fff 70%, var(--gold-pale) 100%)",
                }}
              >
                {/* Quote icon */}
                <Quote
                  size={32}
                  style={{ color: "var(--gold-light)", opacity: 0.7 }}
                />

                {/* Stars */}
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>

                {/* Quote text */}
                <p
                  className="font-body text-base leading-relaxed flex-1 italic"
                  style={{ color: "var(--text-mid)" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div
                  className="flex items-center gap-3 pt-4 border-t"
                  style={{ borderColor: "var(--border-gold)" }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
                      border: "2px solid var(--border-gold)",
                    }}
                  >
                    {t.emoji}
                  </div>
                  <div>
                    <p
                      className="font-body font-semibold text-sm"
                      style={{ color: "var(--text-dark)" }}
                    >
                      {t.name}
                    </p>
                    <p
                      className="font-body text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {t.role} · {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
