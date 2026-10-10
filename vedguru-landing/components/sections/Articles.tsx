"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

const articles = [
  {
    emoji: "🌅",
    tag: "Practice Guide",
    tagColor: "var(--saffron)",
    tagBg: "var(--saffron-pale)",
    title: "Why Sandhyavandanam Should Be Done at Sunrise — The Science & Tradition",
    excerpt:
      "Ancient Vedic texts prescribe Sandhyavandanam at three specific times of day. Modern science is beginning to explain why these moments are significant.",
    readTime: "5 min read",
    slug: "#articles",
  },
  {
    emoji: "🔤",
    tag: "Sanskrit",
    tagColor: "var(--maroon)",
    tagBg: "#FAE8E8",
    title: "Understanding Svaras: The Tonal Accents That Give Vedic Chanting Its Power",
    excerpt:
      "The three svaras — udatta, anudatta, and svarita — are not just musical notation. They carry precise phonetic and spiritual meaning passed down for millennia.",
    readTime: "7 min read",
    slug: "#articles",
  },
  {
    emoji: "🏡",
    tag: "Daily Life",
    tagColor: "var(--gold)",
    tagBg: "var(--gold-pale)",
    title: "How to Set Up a Simple Home Puja Corner — A Beginner's Guide",
    excerpt:
      "You don't need a large space or expensive items. Here's a practical, traditional guide to creating a sacred corner in any modern home.",
    readTime: "4 min read",
    slug: "#articles",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Articles() {
  return (
    <section
      id="articles"
      className="py-20 md:py-28"
      style={{ background: "var(--ivory)" }}
    >
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="section-tag">Knowledge Base</span>
            <h2
              className="font-display mt-4 mb-2"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              From Our Gurus
            </h2>
            <div className="gold-divider" style={{ margin: "0" }} />
          </div>
          <a
            href="#articles"
            className="flex items-center gap-1.5 font-body font-semibold text-sm whitespace-nowrap"
            style={{ color: "var(--saffron)" }}
          >
            View all articles <ArrowRight size={15} />
          </a>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {articles.map((article) => (
            <motion.div key={article.title} variants={cardVariants}>
              <div className="card h-full flex flex-col">
                {/* Illustration strip */}
                <div
                  className="h-40 flex items-center justify-center text-6xl"
                  style={{
                    background: "linear-gradient(135deg, var(--cream), var(--gold-pale))",
                    borderBottom: "1px solid var(--border-gold)",
                  }}
                >
                  {article.emoji}
                </div>

                <div className="p-6 flex flex-col gap-3 flex-1">
                  {/* Tag */}
                  <span
                    className="font-body text-xs font-semibold px-2.5 py-1 rounded-full w-fit"
                    style={{ background: article.tagBg, color: article.tagColor }}
                  >
                    {article.tag}
                  </span>

                  {/* Title */}
                  <h3
                    className="font-display font-semibold text-lg leading-snug"
                    style={{ color: "var(--maroon)" }}
                  >
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p
                    className="font-body text-sm leading-relaxed flex-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {article.excerpt}
                  </p>

                  {/* Footer */}
                  <div
                    className="flex items-center justify-between pt-3 border-t"
                    style={{ borderColor: "var(--border-gold)" }}
                  >
                    <span
                      className="flex items-center gap-1 font-body text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <Clock size={12} />
                      {article.readTime}
                    </span>
                    <a
                      href={article.slug}
                      className="flex items-center gap-1 font-body font-semibold text-sm"
                      style={{ color: "var(--saffron)" }}
                    >
                      Read more <ArrowRight size={13} />
                    </a>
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
