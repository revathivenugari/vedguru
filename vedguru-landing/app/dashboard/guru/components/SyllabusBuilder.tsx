"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Plus, Trash2, ChevronUp, ChevronDown,
  GripVertical, Edit2, Check, Clock
} from "lucide-react";
import type { Course, Lesson, LessonType } from "../types";
import { LESSON_TYPE_CONFIG } from "../data";

type Props = {
  open: boolean;
  course: Course | null;
  onClose: () => void;
  onSave: (courseId: string, syllabus: Lesson[]) => void;
};

const BLANK_LESSON: Omit<Lesson, "id"> = {
  title: "",
  description: "",
  duration: 45,
  type: "lecture",
};

function LessonRow({
  lesson,
  index,
  total,
  onMoveUp,
  onMoveDown,
  onDelete,
  onEdit,
}: {
  lesson: Lesson;
  index: number;
  total: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
  onEdit: () => void;
}) {
  const cfg = LESSON_TYPE_CONFIG[lesson.type];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.22 }}
      className="flex items-start gap-3 p-4 rounded-xl group"
      style={{
        background: "#fff",
        border: "1.5px solid var(--border-gold)",
      }}
    >
      {/* Drag handle / order */}
      <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-0.5">
        <GripVertical size={14} style={{ color: "var(--border-gold)" }} />
        <span
          className="font-display font-bold text-sm"
          style={{ color: "var(--border-gold)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span
            className="font-body text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: cfg.bg, color: cfg.color }}
          >
            {cfg.icon} {cfg.label}
          </span>
          <span
            className="flex items-center gap-1 font-body text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <Clock size={11} /> {lesson.duration} min
          </span>
        </div>
        <p
          className="font-body font-semibold text-sm"
          style={{ color: "var(--text-dark)" }}
        >
          {lesson.title || <span style={{ color: "var(--text-muted)" }}>Untitled lesson</span>}
        </p>
        {lesson.description && (
          <p
            className="font-body text-xs mt-0.5 line-clamp-1"
            style={{ color: "var(--text-muted)" }}
          >
            {lesson.description}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={onMoveUp}
          disabled={index === 0}
          className="p-1.5 rounded-lg transition-all duration-150"
          style={{
            background: "var(--cream)",
            border: "none",
            cursor: index === 0 ? "not-allowed" : "pointer",
            color: index === 0 ? "var(--border-gold)" : "var(--text-muted)",
          }}
        >
          <ChevronUp size={13} />
        </button>
        <button
          onClick={onMoveDown}
          disabled={index === total - 1}
          className="p-1.5 rounded-lg transition-all duration-150"
          style={{
            background: "var(--cream)",
            border: "none",
            cursor: index === total - 1 ? "not-allowed" : "pointer",
            color: index === total - 1 ? "var(--border-gold)" : "var(--text-muted)",
          }}
        >
          <ChevronDown size={13} />
        </button>
        <button
          onClick={onEdit}
          className="p-1.5 rounded-lg"
          style={{ background: "var(--cream)", border: "none", cursor: "pointer", color: "var(--text-muted)" }}
        >
          <Edit2 size={13} />
        </button>
        <button
          onClick={onDelete}
          className="p-1.5 rounded-lg"
          style={{ background: "#FEF2F2", border: "none", cursor: "pointer", color: "#DC2626" }}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </motion.div>
  );
}

function LessonForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: Omit<Lesson, "id"> & { id?: string };
  onSave: (data: Omit<Lesson, "id">) => void;
  onCancel: () => void;
}) {
  const [title, setTitle]           = useState(initial.title);
  const [description, setDescription] = useState(initial.description);
  const [duration, setDuration]     = useState(String(initial.duration));
  const [type, setType]             = useState<LessonType>(initial.type);
  const [error, setError]           = useState("");

  const handleSave = () => {
    if (!title.trim()) { setError("Lesson title is required"); return; }
    onSave({ title: title.trim(), description: description.trim(), duration: Number(duration) || 45, type });
  };

  const inputCls: React.CSSProperties = {
    width: "100%",
    padding: "10px 13px",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    color: "var(--text-dark)",
    background: "#fff",
    border: "1.5px solid var(--border-gold)",
    borderRadius: "10px",
    outline: "none",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      className="p-4 rounded-xl flex flex-col gap-3"
      style={{
        background: "var(--saffron-pale)",
        border: "2px solid var(--saffron)",
      }}
    >
      <p className="font-body text-xs font-semibold" style={{ color: "var(--saffron)" }}>
        {initial.id ? "✏️ Editing Lesson" : "➕ New Lesson"}
      </p>

      {/* Title */}
      <input
        type="text"
        placeholder="Lesson title *"
        style={{ ...inputCls, borderColor: error ? "#DC2626" : "var(--border-gold)" }}
        value={title}
        onChange={(e) => { setTitle(e.target.value); setError(""); }}
        autoFocus
      />
      {error && <p className="font-body text-xs" style={{ color: "#DC2626" }}>{error}</p>}

      {/* Description */}
      <textarea
        rows={2}
        placeholder="Short description (optional)"
        style={{ ...inputCls, resize: "none" }}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-3">
        {/* Type */}
        <div>
          <p className="font-body text-xs font-semibold mb-1.5" style={{ color: "var(--text-mid)" }}>Type</p>
          <div className="flex flex-col gap-1.5">
            {(Object.keys(LESSON_TYPE_CONFIG) as LessonType[]).map((t) => {
              const cfg = LESSON_TYPE_CONFIG[t];
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-body text-xs font-medium transition-all duration-150"
                  style={{
                    background: type === t ? cfg.bg : "#fff",
                    border: `1.5px solid ${type === t ? cfg.color : "var(--border-gold)"}`,
                    color: type === t ? cfg.color : "var(--text-muted)",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  {cfg.icon} {cfg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Duration */}
        <div>
          <p className="font-body text-xs font-semibold mb-1.5" style={{ color: "var(--text-mid)" }}>Duration (min)</p>
          <div className="flex flex-col gap-1.5">
            {["30", "45", "60", "90"].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDuration(d)}
                className="px-2.5 py-1.5 rounded-lg font-body text-xs font-semibold transition-all duration-150"
                style={{
                  background: duration === d ? "var(--maroon)" : "#fff",
                  border: `1.5px solid ${duration === d ? "var(--maroon)" : "var(--border-gold)"}`,
                  color: duration === d ? "#fff" : "var(--text-muted)",
                  cursor: "pointer",
                }}
              >
                {d} min
              </button>
            ))}
            <input
              type="number"
              min="5"
              placeholder="Custom"
              style={{ ...inputCls, padding: "6px 10px", fontSize: "12px" }}
              value={["30","45","60","90"].includes(duration) ? "" : duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={handleSave}
          className="btn-primary flex-1 justify-center"
          style={{ padding: "9px 16px", fontSize: "13px" }}
        >
          <Check size={14} /> Save Lesson
        </button>
        <button
          onClick={onCancel}
          className="btn-outline"
          style={{ padding: "9px 16px", fontSize: "13px" }}
        >
          Cancel
        </button>
      </div>
    </motion.div>
  );
}

export default function SyllabusBuilder({ open, course, onClose, onSave }: Props) {
  const [lessons, setLessons]         = useState<Lesson[]>([]);
  const [addingNew, setAddingNew]     = useState(false);
  const [editingId, setEditingId]     = useState<string | null>(null);

  // Sync lessons when course changes
  useState(() => {
    if (course) setLessons([...course.syllabus]);
  });

  // Reset when modal opens
  const [lastCourseId, setLastCourseId] = useState<string | null>(null);
  if (course && course.id !== lastCourseId) {
    setLastCourseId(course.id);
    setLessons([...course.syllabus]);
    setAddingNew(false);
    setEditingId(null);
  }

  const moveLesson = (index: number, dir: 1 | -1) => {
    const next = [...lessons];
    const swapIdx = index + dir;
    if (swapIdx < 0 || swapIdx >= next.length) return;
    [next[index], next[swapIdx]] = [next[swapIdx], next[index]];
    setLessons(next);
  };

  const deleteLesson = (id: string) => {
    setLessons((prev) => prev.filter((l) => l.id !== id));
  };

  const addLesson = (data: Omit<Lesson, "id">) => {
    setLessons((prev) => [...prev, { ...data, id: `l-${Date.now()}` }]);
    setAddingNew(false);
  };

  const saveEditLesson = (id: string, data: Omit<Lesson, "id">) => {
    setLessons((prev) => prev.map((l) => (l.id === id ? { ...data, id } : l)));
    setEditingId(null);
  };

  const totalMinutes = lessons.reduce((acc, l) => acc + l.duration, 0);
  const totalHours   = (totalMinutes / 60).toFixed(1);

  return (
    <AnimatePresence>
      {open && course && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50"
            style={{ background: "rgba(26,15,15,0.55)", backdropFilter: "blur(4px)" }}
          />

          {/* Drawer — slides in from right */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 flex flex-col"
            style={{
              width: "min(560px, 100vw)",
              background: "var(--warm-white)",
              boxShadow: "-8px 0 40px rgba(26,15,15,0.2)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between gap-4 px-6 py-5 border-b flex-shrink-0"
              style={{ background: "#fff", borderColor: "var(--border-gold)" }}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{course.emoji}</span>
                  <span className="section-tag" style={{ fontSize: "11px" }}>Syllabus Builder</span>
                </div>
                <h2 className="font-display font-semibold text-xl" style={{ color: "var(--maroon)" }}>
                  {course.title}
                </h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
                    {lessons.length} lessons
                  </span>
                  <span className="font-body text-xs" style={{ color: "var(--text-muted)" }}>·</span>
                  <span className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
                    ~{totalHours} hrs total
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl flex-shrink-0"
                style={{ background: "var(--cream)", border: "none", cursor: "pointer", color: "var(--text-muted)" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Lesson type legend */}
            <div
              className="flex gap-3 px-6 py-3 border-b flex-shrink-0 overflow-x-auto"
              style={{ borderColor: "var(--border-gold)", background: "var(--cream)" }}
            >
              {(Object.entries(LESSON_TYPE_CONFIG) as [LessonType, typeof LESSON_TYPE_CONFIG[LessonType]][]).map(([, cfg]) => (
                <span
                  key={cfg.label}
                  className="flex items-center gap-1 font-body text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap"
                  style={{ background: cfg.bg, color: cfg.color }}
                >
                  {cfg.icon} {cfg.label}
                </span>
              ))}
            </div>

            {/* Lessons list */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-2">
              {lessons.length === 0 && !addingNew && (
                <div className="text-center py-12 flex flex-col items-center gap-3">
                  <span className="text-5xl">📋</span>
                  <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
                    No lessons yet. Add your first lesson below.
                  </p>
                </div>
              )}

              <AnimatePresence>
                {lessons.map((lesson, i) => (
                  editingId === lesson.id ? (
                    <LessonForm
                      key={lesson.id}
                      initial={lesson}
                      onSave={(data) => saveEditLesson(lesson.id, data)}
                      onCancel={() => setEditingId(null)}
                    />
                  ) : (
                    <LessonRow
                      key={lesson.id}
                      lesson={lesson}
                      index={i}
                      total={lessons.length}
                      onMoveUp={() => moveLesson(i, -1)}
                      onMoveDown={() => moveLesson(i, 1)}
                      onDelete={() => deleteLesson(lesson.id)}
                      onEdit={() => { setEditingId(lesson.id); setAddingNew(false); }}
                    />
                  )
                ))}
              </AnimatePresence>

              {/* Add new lesson form */}
              <AnimatePresence>
                {addingNew && (
                  <LessonForm
                    key="new"
                    initial={{ ...BLANK_LESSON }}
                    onSave={addLesson}
                    onCancel={() => setAddingNew(false)}
                  />
                )}
              </AnimatePresence>

              {/* Add lesson button */}
              {!addingNew && (
                <button
                  onClick={() => { setAddingNew(true); setEditingId(null); }}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-body text-sm font-semibold transition-all duration-200 mt-1"
                  style={{
                    border: "2px dashed var(--border-gold)",
                    background: "transparent",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                  }}
                >
                  <Plus size={15} /> Add Lesson
                </button>
              )}
            </div>

            {/* Footer */}
            <div
              className="px-6 py-4 border-t flex items-center justify-between gap-3 flex-shrink-0"
              style={{ background: "#fff", borderColor: "var(--border-gold)" }}
            >
              <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
                {lessons.length} of {course.totalSessions} sessions planned
              </p>
              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="btn-outline"
                  style={{ padding: "10px 20px", fontSize: "13px" }}
                >
                  Discard
                </button>
                <button
                  onClick={() => { onSave(course.id, lessons); onClose(); }}
                  className="btn-primary"
                  style={{ padding: "10px 20px", fontSize: "13px" }}
                >
                  <Check size={14} /> Save Syllabus
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
