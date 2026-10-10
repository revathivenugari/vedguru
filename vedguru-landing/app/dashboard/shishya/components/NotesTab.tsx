"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ChevronRight, X, BookOpen, Pencil, Home } from "lucide-react";
import { SESSION_NOTES, type SessionNote } from "../data";

export default function NotesTab() {
  const [selected, setSelected] = useState<SessionNote | null>(null);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <h3 className="font-display text-xl mb-1" style={{ color: "var(--maroon)" }}>
          <FileText size={17} className="inline mr-2" style={{ color: "var(--saffron)" }} />
          Session Notes from Your Guru
        </h3>
        <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
          After each session, your guru leaves detailed notes, highlights and homework here.
        </p>
      </div>

      {SESSION_NOTES.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-5xl block mb-3">📋</span>
          <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
            No notes yet. Notes will appear here after your first session.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SESSION_NOTES.map((note, i) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              <button
                onClick={() => setSelected(note)}
                className="card p-5 w-full text-left flex flex-col gap-3 transition-all duration-200 h-full"
                style={{ cursor: "pointer", background: "#fff" }}
              >
                {/* Lesson number badge + date */}
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: "var(--saffron-pale)", color: "var(--saffron)" }}>
                    Lesson {i + 1}
                  </span>
                  <span className="font-body text-xs" style={{ color: "var(--text-muted)" }}>{note.date}</span>
                </div>

                {/* Title */}
                <h4 className="font-display font-semibold text-lg leading-snug" style={{ color: "var(--maroon)" }}>
                  {note.lessonTitle}
                </h4>

                {/* Preview */}
                <p className="font-body text-sm leading-relaxed line-clamp-3" style={{ color: "var(--text-muted)" }}>
                  {note.content}
                </p>

                {/* Highlights count */}
                <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--border-gold)" }}>
                  <div className="flex gap-3">
                    <span className="flex items-center gap-1 font-body text-xs font-medium"
                      style={{ color: "var(--gold)" }}>
                      ⭐ {note.highlights.length} highlights
                    </span>
                    {note.homework && (
                      <span className="flex items-center gap-1 font-body text-xs font-medium"
                        style={{ color: "var(--saffron)" }}>
                        📌 Homework
                      </span>
                    )}
                  </div>
                  <span className="flex items-center gap-1 font-body text-xs font-semibold"
                    style={{ color: "var(--saffron)" }}>
                    Read <ChevronRight size={12} />
                  </span>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full note modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50"
              style={{ background: "rgba(26,15,15,0.55)", backdropFilter: "blur(4px)" }}
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 top-6 bottom-6 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[600px] z-50 flex flex-col rounded-2xl overflow-hidden"
              style={{ background: "#fff", boxShadow: "0 24px 80px rgba(26,15,15,0.25)" }}
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0"
                style={{ background: "var(--cream)", borderColor: "var(--border-gold)" }}>
                <div>
                  <p className="font-body text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                    {selected.date} · by {selected.guruName}
                  </p>
                  <h3 className="font-display font-semibold text-xl mt-0.5" style={{ color: "var(--maroon)" }}>
                    {selected.lessonTitle}
                  </h3>
                </div>
                <button onClick={() => setSelected(null)}
                  className="p-2 rounded-xl flex-shrink-0"
                  style={{ background: "var(--ivory)", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                  <X size={18} />
                </button>
              </div>

              {/* Modal body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
                {/* Guru note */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={15} style={{ color: "var(--saffron)" }} />
                    <h4 className="font-body font-semibold text-sm" style={{ color: "var(--text-mid)" }}>
                      Guru&apos;s Note
                    </h4>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: "var(--cream)", border: "1px solid var(--border-gold)" }}>
                    <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-dark)" }}>
                      {selected.content}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                {selected.highlights.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span style={{ color: "var(--gold)" }}>⭐</span>
                      <h4 className="font-body font-semibold text-sm" style={{ color: "var(--text-mid)" }}>
                        Key Highlights
                      </h4>
                    </div>
                    <div className="flex flex-col gap-2">
                      {selected.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-xl"
                          style={{ background: "var(--gold-pale)", border: "1px solid var(--border-gold)" }}>
                          <span className="font-body text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: "var(--gold)", color: "#fff" }}>
                            {i + 1}
                          </span>
                          <p className="font-body text-sm" style={{ color: "var(--text-mid)" }}>{h}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Homework */}
                {selected.homework && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Home size={15} style={{ color: "var(--saffron)" }} />
                      <h4 className="font-body font-semibold text-sm" style={{ color: "var(--text-mid)" }}>
                        Homework
                      </h4>
                    </div>
                    <div className="p-4 rounded-xl"
                      style={{ background: "var(--saffron-pale)", border: "1.5px solid var(--saffron)" }}>
                      <div className="flex items-start gap-3">
                        <Pencil size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--saffron)" }} />
                        <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-dark)" }}>
                          {selected.homework}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal footer */}
              <div className="px-6 py-4 border-t flex justify-end flex-shrink-0"
                style={{ borderColor: "var(--border-gold)", background: "var(--cream)" }}>
                <button onClick={() => setSelected(null)} className="btn-outline"
                  style={{ padding: "9px 22px", fontSize: "13px" }}>
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
