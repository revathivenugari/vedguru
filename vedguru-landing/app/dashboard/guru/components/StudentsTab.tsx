"use client";

import { useState } from "react";
import { Search, Star, Calendar, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import type { Student, Course } from "../types";
import { LEVEL_LABELS } from "../data";

type Props = {
  students: Student[];
  courses: Course[];
};

export default function StudentsTab({ students, courses }: Props) {
  const [search, setSearch]           = useState("");
  const [filterCourse, setFilterCourse] = useState("all");
  const [expandedId, setExpandedId]   = useState<string | null>(null);

  const courseMap = Object.fromEntries(courses.map((c) => [c.id, c]));

  const filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());
    const matchCourse = filterCourse === "all" || s.enrolledCourse === filterCourse;
    return matchSearch && matchCourse;
  });

  const completedCount = students.filter(
    (s) => s.sessionsCompleted >= s.totalSessions
  ).length;

  return (
    <div className="flex flex-col gap-5">
      {/* Summary row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Students",  value: students.length,  color: "var(--saffron)" },
          { label: "Active",          value: students.filter(s => s.sessionsCompleted < s.totalSessions).length, color: "var(--gold)" },
          { label: "Completed",       value: completedCount,   color: "#16A34A" },
          { label: "Avg Rating",
            value: students.filter(s => s.rating).length
              ? (students.filter(s => s.rating).reduce((a, s) => a + (s.rating ?? 0), 0) /
                 students.filter(s => s.rating).length).toFixed(1) + " ★"
              : "—",
            color: "#F59E0B"
          },
        ].map((s) => (
          <div
            key={s.label}
            className="card p-4 flex flex-col gap-1"
          >
            <p className="font-display font-bold text-2xl" style={{ color: s.color }}>{s.value}</p>
            <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 relative">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--text-muted)" }}
          />
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl font-body text-sm outline-none"
            style={{
              background: "#fff",
              border: "1.5px solid var(--border-gold)",
              color: "var(--text-dark)",
              fontFamily: "var(--font-body)",
            }}
          />
        </div>

        {/* Course filter */}
        <select
          value={filterCourse}
          onChange={(e) => setFilterCourse(e.target.value)}
          className="px-4 py-2.5 rounded-xl font-body text-sm outline-none"
          style={{
            background: "#fff",
            border: "1.5px solid var(--border-gold)",
            color: "var(--text-dark)",
            fontFamily: "var(--font-body)",
            minWidth: "180px",
          }}
        >
          <option value="all">All Courses</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      {/* Students list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
            No students match your search.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((student) => {
            const course    = courseMap[student.enrolledCourse];
            const progress  = Math.round((student.sessionsCompleted / student.totalSessions) * 100);
            const completed = student.sessionsCompleted >= student.totalSessions;
            const expanded  = expandedId === student.id;

            return (
              <div
                key={student.id}
                className="card overflow-visible"
                style={{ borderColor: expanded ? "var(--saffron)" : undefined }}
              >
                {/* Main row */}
                <div
                  className="flex items-center gap-4 p-4 cursor-pointer"
                  onClick={() => setExpandedId(expanded ? null : student.id)}
                >
                  {/* Avatar */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
                      border: "2px solid var(--border-gold)",
                    }}
                  >
                    {student.emoji}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-body font-semibold text-sm" style={{ color: "var(--text-dark)" }}>
                        {student.name}
                      </p>
                      {completed && (
                        <span
                          className="font-body text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: "#DCFCE7", color: "#16A34A" }}
                        >
                          Completed ✓
                        </span>
                      )}
                      {student.rating && (
                        <span className="flex items-center gap-0.5 font-body text-xs font-semibold"
                          style={{ color: "#F59E0B" }}>
                          <Star size={11} fill="#F59E0B" /> {student.rating}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                      {student.location} · {course?.emoji} {course?.title ?? "—"}
                    </p>

                    {/* Progress bar */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--cream)" }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${progress}%`,
                            background: completed ? "#16A34A" : "linear-gradient(90deg, var(--saffron), var(--gold-light))",
                          }}
                        />
                      </div>
                      <span className="font-body text-xs flex-shrink-0" style={{ color: "var(--text-muted)" }}>
                        {student.sessionsCompleted}/{student.totalSessions}
                      </span>
                    </div>
                  </div>

                  {/* Next session + expand */}
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    {!completed && (
                      <span className="font-body text-xs font-medium" style={{ color: "var(--saffron)" }}>
                        {student.nextSession}
                      </span>
                    )}
                    {expanded
                      ? <ChevronUp size={16} style={{ color: "var(--text-muted)" }} />
                      : <ChevronDown size={16} style={{ color: "var(--text-muted)" }} />
                    }
                  </div>
                </div>

                {/* Expanded detail */}
                {expanded && (
                  <div
                    className="px-4 pb-4 flex flex-col gap-4 border-t"
                    style={{ borderColor: "var(--border-gold)" }}
                  >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
                      {[
                        { icon: <BookOpen size={13} />, label: "Course",    value: course?.title ?? "—" },
                        { icon: <Star size={13} />,     label: "Level",     value: LEVEL_LABELS[student.level] },
                        { icon: <Calendar size={13} />, label: "Joined",    value: student.joinedAt },
                        { icon: <Calendar size={13} />, label: "Next",      value: student.nextSession },
                      ].map((d) => (
                        <div
                          key={d.label}
                          className="p-3 rounded-xl flex flex-col gap-1"
                          style={{ background: "var(--cream)", border: "1px solid var(--border-gold)" }}
                        >
                          <span className="flex items-center gap-1 font-body text-xs font-semibold"
                            style={{ color: "var(--text-muted)" }}>
                            <span style={{ color: "var(--saffron)" }}>{d.icon}</span>
                            {d.label}
                          </span>
                          <p className="font-body text-sm font-semibold" style={{ color: "var(--text-dark)" }}>
                            {d.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Course syllabus progress */}
                    {course && course.syllabus.length > 0 && (
                      <div>
                        <p className="font-body text-xs font-semibold mb-2" style={{ color: "var(--text-mid)" }}>
                          Syllabus Progress
                        </p>
                        <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto pr-1">
                          {course.syllabus.map((lesson, i) => {
                            const done = i < student.sessionsCompleted;
                            const current = i === student.sessionsCompleted;
                            return (
                              <div key={lesson.id} className="flex items-center gap-2.5">
                                <span className="text-sm flex-shrink-0">
                                  {done ? "✅" : current ? "▶️" : "⭕"}
                                </span>
                                <p
                                  className="font-body text-xs"
                                  style={{
                                    color: done
                                      ? "var(--text-muted)"
                                      : current
                                      ? "var(--saffron)"
                                      : "var(--text-muted)",
                                    fontWeight: current ? 600 : 400,
                                  }}
                                >
                                  {i + 1}. {lesson.title}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="flex gap-2 flex-wrap">
                      <button
                        className="btn-primary"
                        style={{ padding: "8px 16px", fontSize: "12px" }}
                      >
                        <Calendar size={12} /> Schedule Session
                      </button>
                      <button
                        className="btn-outline"
                        style={{ padding: "8px 16px", fontSize: "12px" }}
                      >
                        Add Note
                      </button>
                      {!completed && (
                        <button
                          className="font-body text-xs font-semibold px-3 py-2 rounded-full"
                          style={{
                            background: "#DCFCE7",
                            color: "#16A34A",
                            border: "none",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            // In real app: mark session complete
                          }}
                        >
                          ✓ Mark Session Complete
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
