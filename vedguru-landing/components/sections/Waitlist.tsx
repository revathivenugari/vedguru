"use client";

import { motion } from "framer-motion";
import WaitlistForm from "./WaitlistForm";

export default function Waitlist() {
  return (
    <section
      id="waitlist"
      className="py-20 md:py-28 mandala-bg"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-lg mx-auto px-5">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-4xl block mb-4">🪔</span>
          <span className="section-tag">Early Access</span>
          <h2
            className="font-display mt-4 mb-3"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}
          >
            Join the VedGuru Waitlist
          </h2>
          <div className="gold-divider mb-4" />
          <p
            className="font-body text-base"
            style={{ color: "var(--text-muted)" }}
          >
            We&apos;re launching soon. Be the first to access live Vedic learning
            sessions with verified gurus.
          </p>
        </motion.div>

        <motion.div
          className="card p-7"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <WaitlistForm />
        </motion.div>
      </div>
    </section>
  );
}
