"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Who are the gurus on VedGuru? How are they verified?",
    a: "Every guru on VedGuru goes through a manual verification process. We check their Vedic training lineage, qualifications, years of practice, and conduct a live teaching evaluation before they can take any students. You will always see a verified badge on approved gurus.",
  },
  {
    q: "I am a complete beginner. Can I still join?",
    a: "Absolutely. Most of our courses — including Sandhyavandanam Basics — are designed specifically for beginners with zero prior knowledge. Your guru will start from the very foundation and progress at your comfort. Many of our students are adults learning for the first time.",
  },
  {
    q: "How do the live video sessions work?",
    a: "After you sign up and get matched with a guru, you book a session at a time that works for both of you. Sessions happen over our built-in secure video call — no third-party apps needed. Your guru shares screen, demonstrates practices live, and answers your questions in real time.",
  },
  {
    q: "What if I am not satisfied with my guru match?",
    a: "We offer a free re-match. If after your first session you feel the teaching style or pace isn't right for you, simply let us know and we will connect you with another guru at no extra charge.",
  },
  {
    q: "Is VedGuru available outside India?",
    a: "Yes. Our platform is accessible from anywhere in the world. We have students in the US, UK, Australia, Singapore, and across the Gulf. Sessions are conducted online, so geography is not a barrier.",
  },
  {
    q: "What languages are sessions conducted in?",
    a: "Most sessions are conducted in Tamil, Telugu, Kannada, Sanskrit, or Hindi depending on your guru preference. You can filter gurus by language when browsing profiles.",
  },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="faq-item">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left bg-transparent border-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <span
          className="font-display font-semibold text-lg leading-snug"
          style={{ color: "var(--maroon)" }}
        >
          {q}
        </span>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200 mt-0.5"
          style={{
            background: isOpen ? "var(--saffron)" : "var(--gold-pale)",
            color: isOpen ? "#fff" : "var(--gold)",
            border: `1px solid ${isOpen ? "var(--saffron)" : "var(--border-gold)"}`,
          }}
        >
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="font-body text-base leading-relaxed pb-5"
              style={{ color: "var(--text-muted)" }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 md:py-28"
      style={{ background: "var(--warm-white)" }}
    >
      <div className="max-w-3xl mx-auto px-5">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Questions</span>
          <h2
            className="font-display mt-4 mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="gold-divider mb-4" />
          <p
            className="font-body text-base"
            style={{ color: "var(--text-muted)" }}
          >
            Can&apos;t find your answer?{" "}
            <a
              href="mailto:hello@vedguru.in"
              style={{ color: "var(--saffron)", fontWeight: 600 }}
            >
              Write to us
            </a>{" "}
            — we respond within 24 hours.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          className="card"
          style={{ padding: "0 28px", overflow: "visible" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.q}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
