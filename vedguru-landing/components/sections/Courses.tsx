"use client";

import { motion } from "framer-motion";
import { Sunrise, BookOpen, Flame, Music, ArrowRight } from "lucide-react";

const courses = [
  {
    icon: <Sunrise size={26} />,
    tag: "Beginner",
    tagColor: "#16A34A",
    tagBg: "#E6FAF0",
    title: "Sandhyavandanam Basics",
    description:
      "Master the complete Sandhyavandanam ritual — morning, afternoon, and evening — with proper pronunciation and mudras.",
    sessions: "12 sessions",
    level: "All ages",
  },
  {
    icon: <BookOpen size={26} />,
    tag: "Foundational",
    tagColor: "var(--gold)",
    tagBg: "var(--gold-pale)",
    title: "Sanskrit Pronunciation",
    description:
      "Learn correct Vedic Sanskrit pronunciation, svara (accent) rules, and how to recite slokas with clarity and confidence.",
    sessions: "8 sessions",
    level: "Beginner+",
  },
  {
    icon: <Flame size={26} />,
    tag: "Intermediate",
    tagColor: "var(--saffron)",
    tagBg: "var(--saffron-pale)",
    title: "Daily Rituals & Puja",
    description:
      "Learn the meaning and method of daily home rituals — Panchamahayagna, Agnihotra basics, and Nityakarma.",
    sessions: "10 sessions",
    level: "Some background",
  },
  {
    icon: <Music size={26} />,
    tag: "All Levels",
    tagColor: "var(--maroon)",
    tagBg: "#FAE8E8",
    title: "Mantra Chanting",
    description:
      "Guided recitation of Gayatri Mantra, Rudram, Chamakam, and Vishnu Sahasranama with tonal accuracy.",
    sessions: "6 sessions",
    level: "All levels",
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

export default function Courses() {
  return (
    <section
      id="courses"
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
          <span className="section-tag">Our Offerings</span>
          <h2
            className="font-display mt-4 mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
          >
            What You'll Learn
          </h2>
          <div className="gold-divider mb-4" />
          <p
            className="font-body text-base max-w-xl mx-auto"
            style={{ color: "var(--text-muted)" }}
          >
            Each course is a structured journey — guided by a personal guru,
            rooted in authentic tradition.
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
          {courses.map((course) => (
            <motion.div key={course.title} variants={cardVariants}>
              <div className="card p-6 h-full flex flex-col gap-4">
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
                    color: "var(--saffron)",
                    border: "1px solid var(--border-gold)",
                  }}
                >
                  {course.icon}
                </div>

                {/* Tag */}
                <span
                  className="font-body text-xs font-semibold px-2.5 py-1 rounded-full w-fit"
                  style={{ background: course.tagBg, color: course.tagColor }}
                >
                  {course.tag}
                </span>

                {/* Title */}
                <h3
                  className="font-display font-semibold text-xl leading-tight"
                  style={{ color: "var(--maroon)" }}
                >
                  {course.title}
                </h3>

                {/* Description */}
                <p
                  className="font-body text-sm leading-relaxed flex-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {course.description}
                </p>

                {/* Meta row */}
                <div
                  className="flex items-center justify-between pt-3 border-t text-xs font-body font-medium"
                  style={{ borderColor: "var(--border-gold)", color: "var(--text-muted)" }}
                >
                  <span>📅 {course.sessions}</span>
                  <span>👤 {course.level}</span>
                </div>

                {/* CTA */}
                <a
                  href="#waitlist"
                  className="flex items-center gap-1.5 text-sm font-semibold font-body transition-colors duration-200"
                  style={{ color: "var(--saffron)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--maroon)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--saffron)")}
                >
                  Learn More <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
