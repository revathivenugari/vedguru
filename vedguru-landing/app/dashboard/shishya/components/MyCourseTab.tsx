"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChevronDown, ChevronUp, Calendar, BookOpen } from "lucide-react";
import { ENROLLED_COURSE, SYLLABUS } from "../data";

const TYPE_CONFIG = {
  lecture:    { label: "Lecture",    bg: "var(--gold-pale)",    color: "var(--gold)",    icon: "📖" },
  practice:   { label: "Practice",   bg: "var(--saffron-pale)", color: "var(--saffron)", icon: "🔁" },
  assessment: { label: "Assessment", bg: "#FAE8E8",             color: "var(--maroon)",  icon: "📝" },
  qa:         { label: "Q&A",        bg: "#EFF6FF",             color: "#2563EB",        icon: "💬" },
};

export default function MyCourseTab() {
  const [expandedId, setExpandedId] = useState<string | null>("l-006"); // current lesson open by default
  const course   = ENROLLED_COURSE;
  const progress = Math.round((course.completedSessions / course.totalSessions) * 100);
  const remaining = course.totalSessions - course.completedSessions;
  const totalMinutes = SYLLABUS.reduce((a, l) => a + l.duration, 0);

  return (
    <div className="flex flex-col gap-6">
      {/* Course header card */}
      <div
        className="card p-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, var(--maroon) 0%, #3D0A0A 100%)" }}
      >
        {/* bg mandala */}
        <svg className="absolute right-0 top-0 opacity-10 pointer-events-none" width="200" height="200" viewBox="0 0 200 200" fill="none">
          {[80,60,40,20].map((r,i) => <circle key={i} cx="160" cy="40" r={r} stroke="#C9941A" strokeWidth="0.6" strokeDasharray="4 6"/>)}
        </svg>

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(201,148,26,0.4)" }}>
                {course.emoji}
              </div>
              <div>
                <span className="font-body text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(201,148,26,0.2)", color: "var(--gold-light)", border: "1px solid rgba(201,148,26,0.3)" }}>
                  Currently Enrolled
                </span>
                <h2 className="font-display font-semibold text-xl mt-1.5 text-white">{course.title}</h2>
                <p className="font-body text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.6)" }}>
                  with {course.guruEmoji} {course.guruName} · {course.language} · {course.level}
                </p>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "Completed",  value: `${course.completedSessions}/${course.totalSessions}` },
              { label: "Remaining",  value: `${remaining} sessions` },
              { label: "Total Time", value: `${(totalMinutes/60).toFixed(0)}h` },
            ].map(s => (
              <div key={s.label} className="text-center py-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(201,148,26,0.2)" }}>
                <p className="font-display font-bold text-xl" style={{ color: "var(--gold-light)" }}>{s.value}</p>
                <p className="font-body text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="font-body text-sm font-semibold text-white">Your Progress</p>
              <p className="font-body text-sm font-semibold" style={{ color: "var(--gold-light)" }}>{progress}%</p>
            </div>
            <div className="h-3 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.12)" }}>
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                style={{ background: "linear-gradient(90deg, var(--saffron), var(--gold-light))" }}
              />
            </div>
          </div>

          {/* Next session */}
          <div className="flex items-center gap-2 mt-4 pt-4 border-t" style={{ borderColor: "rgba(201,148,26,0.2)" }}>
            <Calendar size={14} style={{ color: "var(--gold-light)" }} />
            <p className="font-body text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
              Next session: <span className="font-semibold text-white">{course.nextSession}</span>
            </p>
            <button className="ml-auto btn-primary" style={{ padding: "7px 16px", fontSize: "12px",
              background: "linear-gradient(135deg, var(--gold), var(--gold-light))", color: "var(--maroon)" }}>
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Syllabus */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl" style={{ color: "var(--maroon)" }}>
            <BookOpen size={17} className="inline mr-2" style={{ color: "var(--saffron)" }} />
            Course Syllabus
          </h3>
          <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
            {SYLLABUS.length} lessons · {(totalMinutes/60).toFixed(1)} hours
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {SYLLABUS.map((lesson) => {
            const cfg       = TYPE_CONFIG[lesson.type];
            const expanded  = expandedId === lesson.id;
            const isDone    = lesson.status === "completed";
            const isCurrent = lesson.status === "current";

            return (
              <motion.div
                key={lesson.id}
                layout
                className="card overflow-visible"
                style={{
                  borderColor: isCurrent ? "var(--saffron)" : isDone ? "var(--border-gold)" : "var(--border-gold)",
                  background: isCurrent ? "var(--saffron-pale)" : isDone ? "#fff" : "#fff",
                  opacity: lesson.status === "upcoming" ? 0.75 : 1,
                }}
              >
                {/* Row */}
                <div
                  className="flex items-center gap-3 p-4 cursor-pointer"
                  onClick={() => setExpandedId(expanded ? null : lesson.id)}
                >
                  {/* Status dot */}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-base"
                    style={{
                      background: isDone ? "var(--saffron)" : isCurrent ? "var(--maroon)" : "var(--cream)",
                      border: `2px solid ${isDone ? "var(--saffron)" : isCurrent ? "var(--maroon)" : "var(--border-gold)"}`,
                      color: isDone || isCurrent ? "#fff" : "var(--text-muted)",
                    }}>
                    {isDone ? "✓" : isCurrent ? "▶" : lesson.number}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-body font-semibold text-sm"
                        style={{ color: isCurrent ? "var(--maroon)" : isDone ? "var(--text-mid)" : "var(--text-dark)" }}>
                        {lesson.title}
                      </p>
                      {isCurrent && (
                        <span className="font-body text-xs font-bold px-2 py-0.5 rounded-full animate-pulse"
                          style={{ background: "var(--saffron)", color: "#fff" }}>Current</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="font-body text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{ background: cfg.bg, color: cfg.color }}>
                        {cfg.icon} {cfg.label}
                      </span>
                      <span className="flex items-center gap-1 font-body text-xs" style={{ color: "var(--text-muted)" }}>
                        <Clock size={11} /> {lesson.duration} min
                      </span>
                    </div>
                  </div>

                  {expanded
                    ? <ChevronUp size={15} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                    : <ChevronDown size={15} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                  }
                </div>

                {/* Expanded description */}
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="px-4 pb-4 pt-1 border-t" style={{ borderColor: "var(--border-gold)" }}>
                        <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-mid)" }}>
                          {lesson.description}
                        </p>
                        {isDone && (
                          <p className="font-body text-xs mt-2 font-semibold" style={{ color: "var(--saffron)" }}>
                            ✅ Completed · Check the Notes tab for your guru's feedback on this lesson.
                          </p>
                        )}
                        {isCurrent && (
                          <div className="flex gap-2 mt-3">
                            <button className="btn-primary" style={{ padding: "8px 18px", fontSize: "12px" }}>
                              Join Session
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
