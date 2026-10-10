"use client";

import { BookOpen, Users, Clock, Edit2, Archive, ChevronRight } from "lucide-react";
import type { Course } from "../types";
import { STATUS_CONFIG, LEVEL_LABELS } from "../data";

type Props = {
  course: Course;
  onEdit: (course: Course) => void;
  onOpenSyllabus: (course: Course) => void;
  onArchive: (id: string) => void;
};

export default function CourseCard({ course, onEdit, onOpenSyllabus, onArchive }: Props) {
  const status = STATUS_CONFIG[course.status];
  const progress = Math.round((course.enrolledCount / course.maxStudents) * 100);

  return (
    <div className="card p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
              border: "1px solid var(--border-gold)",
            }}
          >
            {course.emoji}
          </div>
          <div>
            <h3
              className="font-display font-semibold text-lg leading-tight"
              style={{ color: "var(--maroon)" }}
            >
              {course.title}
            </h3>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span
                className="font-body text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ background: status.bg, color: status.color }}
              >
                ● {status.label}
              </span>
              <span
                className="font-body text-xs px-2 py-0.5 rounded-full"
                style={{ background: "var(--gold-pale)", color: "var(--gold)" }}
              >
                {LEVEL_LABELS[course.level]}
              </span>
              <span
                className="font-body text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {course.language}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1.5 flex-shrink-0">
          <button
            onClick={() => onEdit(course)}
            title="Edit course"
            className="p-2 rounded-lg transition-colors duration-200"
            style={{ background: "var(--cream)", border: "1px solid var(--border-gold)", cursor: "pointer", color: "var(--text-muted)" }}
          >
            <Edit2 size={14} />
          </button>
          {course.status !== "archived" && (
            <button
              onClick={() => onArchive(course.id)}
              title="Archive course"
              className="p-2 rounded-lg transition-colors duration-200"
              style={{ background: "var(--cream)", border: "1px solid var(--border-gold)", cursor: "pointer", color: "var(--text-muted)" }}
            >
              <Archive size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Description */}
      <p
        className="font-body text-sm leading-relaxed line-clamp-2"
        style={{ color: "var(--text-muted)" }}
      >
        {course.description}
      </p>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: <Clock size={13} />, label: "Sessions", value: course.totalSessions },
          { icon: <Users size={13} />, label: "Enrolled", value: `${course.enrolledCount}/${course.maxStudents}` },
          { icon: <BookOpen size={13} />, label: "Lessons", value: course.syllabus.length },
        ].map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-1 py-2.5 rounded-xl"
            style={{ background: "var(--cream)", border: "1px solid var(--border-gold)" }}
          >
            <span style={{ color: "var(--saffron)" }}>{s.icon}</span>
            <p className="font-display font-bold text-base" style={{ color: "var(--text-dark)" }}>
              {s.value}
            </p>
            <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Enrollment bar */}
      {course.status === "active" && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
              Enrollment
            </p>
            <p className="font-body text-xs font-semibold" style={{ color: "var(--saffron)" }}>
              {progress}%
            </p>
          </div>
          <div
            className="h-2 w-full rounded-full overflow-hidden"
            style={{ background: "var(--cream)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background: progress >= 80
                  ? "var(--maroon)"
                  : "linear-gradient(90deg, var(--saffron), var(--gold-light))",
              }}
            />
          </div>
        </div>
      )}

      {/* Price + Syllabus CTA */}
      <div
        className="flex items-center justify-between pt-3 border-t"
        style={{ borderColor: "var(--border-gold)" }}
      >
        <p className="font-body text-sm" style={{ color: "var(--text-mid)" }}>
          <span className="font-display font-bold text-lg" style={{ color: "var(--saffron)" }}>
            ₹{course.pricePerSession}
          </span>
          <span className="text-xs ml-1" style={{ color: "var(--text-muted)" }}>/ session</span>
        </p>
        <button
          onClick={() => onOpenSyllabus(course)}
          className="flex items-center gap-1.5 font-body text-sm font-semibold transition-colors duration-200"
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--saffron)" }}
        >
          View Syllabus <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
