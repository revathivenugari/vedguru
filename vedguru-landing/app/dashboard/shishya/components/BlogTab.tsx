"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ArrowLeft, BookOpen } from "lucide-react";
import { ARTICLES, type Article } from "../data";

// Simple markdown-ish renderer — bold **text**, newlines → paragraphs
function ArticleBody({ content }: { content: string }) {
  const paragraphs = content.split("\n\n").filter(Boolean);
  return (
    <div className="flex flex-col gap-4">
      {paragraphs.map((para, i) => {
        // Heading line
        if (para.startsWith("**") && para.endsWith("**") && !para.slice(2).includes("**")) {
          return (
            <h4 key={i} className="font-display font-semibold text-xl mt-2"
              style={{ color: "var(--maroon)" }}>
              {para.replace(/\*\*/g, "")}
            </h4>
          );
        }
        // Mixed bold inline
        const parts = para.split(/(\*\*.*?\*\*)/g);
        return (
          <p key={i} className="font-body text-base leading-relaxed" style={{ color: "var(--text-dark)" }}>
            {parts.map((part, j) =>
              part.startsWith("**") && part.endsWith("**")
                ? <strong key={j} style={{ color: "var(--maroon)", fontFamily: "var(--font-display)" }}>
                    {part.replace(/\*\*/g, "")}
                  </strong>
                : part
            )}
          </p>
        );
      })}
    </div>
  );
}

export default function BlogTab() {
  const [reading, setReading] = useState<Article | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <AnimatePresence mode="wait">
        {/* ── Article list ── */}
        {!reading && (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28 }}
            className="flex flex-col gap-5"
          >
            <div>
              <h3 className="font-display text-xl mb-1" style={{ color: "var(--maroon)" }}>
                <BookOpen size={17} className="inline mr-2" style={{ color: "var(--saffron)" }} />
                Knowledge Blog
              </h3>
              <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
                Curated articles from our gurus to deepen your understanding.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ARTICLES.map((article, i) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                >
                  <button
                    onClick={() => setReading(article)}
                    className="card w-full text-left flex flex-col h-full transition-all duration-200"
                    style={{ cursor: "pointer", padding: 0 }}
                  >
                    {/* Illustration strip */}
                    <div className="h-36 flex items-center justify-center text-5xl rounded-t-2xl"
                      style={{ background: "linear-gradient(135deg, var(--cream), var(--gold-pale))",
                        borderBottom: "1px solid var(--border-gold)" }}>
                      {article.emoji}
                    </div>

                    <div className="p-5 flex flex-col gap-3 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-body text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ background: article.tagBg, color: article.tagColor }}>
                          {article.tag}
                        </span>
                        <span className="flex items-center gap-1 font-body text-xs" style={{ color: "var(--text-muted)" }}>
                          <Clock size={11} /> {article.readTime}
                        </span>
                      </div>

                      <h4 className="font-display font-semibold text-lg leading-snug"
                        style={{ color: "var(--maroon)" }}>
                        {article.title}
                      </h4>

                      <p className="font-body text-sm leading-relaxed flex-1 line-clamp-3"
                        style={{ color: "var(--text-muted)" }}>
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-3 border-t"
                        style={{ borderColor: "var(--border-gold)" }}>
                        <span className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
                          {article.date}
                        </span>
                        <span className="font-body text-sm font-semibold"
                          style={{ color: "var(--saffron)" }}>
                          Read article →
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Full article view ── */}
        {reading && (
          <motion.div
            key="article"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.28 }}
            className="flex flex-col gap-6"
          >
            {/* Back button */}
            <button
              onClick={() => setReading(null)}
              className="flex items-center gap-2 font-body text-sm font-semibold w-fit"
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}
            >
              <ArrowLeft size={15} /> Back to articles
            </button>

            {/* Article header */}
            <div className="card overflow-hidden p-0">
              <div className="h-48 flex items-center justify-center text-7xl"
                style={{ background: "linear-gradient(135deg, var(--cream), var(--gold-pale))",
                  borderBottom: "1px solid var(--border-gold)" }}>
                {reading.emoji}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-body text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{ background: reading.tagBg, color: reading.tagColor }}>
                    {reading.tag}
                  </span>
                  <span className="flex items-center gap-1.5 font-body text-xs"
                    style={{ color: "var(--text-muted)" }}>
                    <Clock size={12} /> {reading.readTime} · {reading.date}
                  </span>
                </div>

                <h2 className="font-display font-semibold mb-6"
                  style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", color: "var(--maroon)", lineHeight: 1.25 }}>
                  {reading.title}
                </h2>

                {/* Gold divider */}
                <div className="gold-divider mb-6" style={{ margin: "0 0 24px 0" }} />

                {/* Full content */}
                <ArticleBody content={reading.content} />
              </div>
            </div>

            {/* Back button bottom */}
            <button
              onClick={() => setReading(null)}
              className="btn-outline w-fit"
              style={{ padding: "10px 22px", fontSize: "13px" }}
            >
              <ArrowLeft size={14} /> Back to articles
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
