"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import type { Course, CourseLevel, CourseStatus } from "../types";
import { LANGUAGES } from "../data";

type Props = {
  open: boolean;
  editing: Course | null;
  onClose: () => void;
  onSave: (course: Course) => void;
};

const EMOJIS = ["🌅", "🌟", "🪔", "📿", "🎵", "📜", "🙏", "🔱", "☀️", "🌺"];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 14px",
  fontFamily: "var(--font-body)",
  fontSize: "14px",
  color: "var(--text-dark)",
  background: "#fff",
  border: "1.5px solid var(--border-gold)",
  borderRadius: "12px",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-body)",
  fontSize: "13px",
  fontWeight: 600,
  color: "var(--text-mid)",
  marginBottom: "6px",
};

export default function CreateCourseModal({ open, editing, onClose, onSave }: Props) {
  const [title, setTitle]               = useState("");
  const [description, setDescription]   = useState("");
  const [level, setLevel]               = useState<CourseLevel>("beginner");
  const [language, setLanguage]         = useState("Tamil");
  const [maxStudents, setMaxStudents]   = useState("5");
  const [price, setPrice]               = useState("400");
  const [totalSessions, setTotalSessions] = useState("12");
  const [status, setStatus]             = useState<CourseStatus>("draft");
  const [emoji, setEmoji]               = useState("🌅");
  const [saving, setSaving]             = useState(false);
  const [errors, setErrors]             = useState<Record<string, string>>({});

  // Populate form when editing
  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setDescription(editing.description);
      setLevel(editing.level);
      setLanguage(editing.language);
      setMaxStudents(String(editing.maxStudents));
      setPrice(String(editing.pricePerSession));
      setTotalSessions(String(editing.totalSessions));
      setStatus(editing.status);
      setEmoji(editing.emoji);
    } else {
      setTitle(""); setDescription(""); setLevel("beginner");
      setLanguage("Tamil"); setMaxStudents("5"); setPrice("400");
      setTotalSessions("12"); setStatus("draft"); setEmoji("🌅");
    }
    setErrors({});
  }, [editing, open]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title.trim())       e.title       = "Title is required";
    if (!description.trim()) e.description = "Description is required";
    if (!price || isNaN(Number(price)) || Number(price) < 0) e.price = "Enter a valid price";
    if (!totalSessions || isNaN(Number(totalSessions)) || Number(totalSessions) < 1) e.totalSessions = "Enter valid session count";
    return e;
  };

  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));
    const course: Course = {
      id: editing?.id ?? `course-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      level,
      language,
      maxStudents: Number(maxStudents) || 5,
      pricePerSession: Number(price),
      totalSessions: Number(totalSessions),
      status,
      emoji,
      syllabus: editing?.syllabus ?? [],
      enrolledCount: editing?.enrolledCount ?? 0,
      createdAt: editing?.createdAt ?? new Date().toISOString().split("T")[0],
    };
    onSave(course);
    setSaving(false);
  };

  return (
    <AnimatePresence>
      {open && (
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

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-6 bottom-6 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[560px] z-50 overflow-y-auto rounded-2xl"
            style={{
              background: "#fff",
              boxShadow: "0 24px 80px rgba(26,15,15,0.25)",
            }}
          >
            {/* Modal header */}
            <div
              className="sticky top-0 flex items-center justify-between px-6 py-4 border-b z-10"
              style={{ background: "#fff", borderColor: "var(--border-gold)" }}
            >
              <h2 className="font-display font-semibold text-xl" style={{ color: "var(--maroon)" }}>
                {editing ? "Edit Course" : "Create New Course"}
              </h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg"
                style={{ background: "var(--cream)", border: "none", cursor: "pointer", color: "var(--text-muted)" }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-5 flex flex-col gap-5">
              {/* Emoji picker */}
              <div>
                <label style={labelStyle}>Course Icon</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJIS.map((e) => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => setEmoji(e)}
                      className="w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all duration-150"
                      style={{
                        background: emoji === e ? "var(--saffron-pale)" : "var(--cream)",
                        border: `2px solid ${emoji === e ? "var(--saffron)" : "var(--border-gold)"}`,
                        cursor: "pointer",
                      }}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label style={labelStyle}>Course Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Sandhyavandanam Basics"
                  style={{ ...inputStyle, borderColor: errors.title ? "#DC2626" : "var(--border-gold)" }}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                {errors.title && <p className="font-body text-xs mt-1" style={{ color: "#DC2626" }}>{errors.title}</p>}
              </div>

              {/* Description */}
              <div>
                <label style={labelStyle}>Description *</label>
                <textarea
                  rows={3}
                  placeholder="What will students learn in this course?"
                  style={{ ...inputStyle, resize: "none", borderColor: errors.description ? "#DC2626" : "var(--border-gold)" }}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                {errors.description && <p className="font-body text-xs mt-1" style={{ color: "#DC2626" }}>{errors.description}</p>}
              </div>

              {/* Level + Language */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>Level</label>
                  <select
                    style={{ ...inputStyle }}
                    value={level}
                    onChange={(e) => setLevel(e.target.value as CourseLevel)}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Language</label>
                  <select
                    style={{ ...inputStyle }}
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Sessions + Price + Max students */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label style={labelStyle}>Total Sessions *</label>
                  <input
                    type="number" min="1"
                    style={{ ...inputStyle, borderColor: errors.totalSessions ? "#DC2626" : "var(--border-gold)" }}
                    value={totalSessions}
                    onChange={(e) => setTotalSessions(e.target.value)}
                  />
                  {errors.totalSessions && <p className="font-body text-xs mt-1" style={{ color: "#DC2626" }}>{errors.totalSessions}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Max Students</label>
                  <input
                    type="number" min="1"
                    style={inputStyle}
                    value={maxStudents}
                    onChange={(e) => setMaxStudents(e.target.value)}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Price / Session (₹) *</label>
                  <input
                    type="number" min="0"
                    style={{ ...inputStyle, borderColor: errors.price ? "#DC2626" : "var(--border-gold)" }}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                  {errors.price && <p className="font-body text-xs mt-1" style={{ color: "#DC2626" }}>{errors.price}</p>}
                </div>
              </div>

              {/* Status */}
              <div>
                <label style={labelStyle}>Status</label>
                <div className="flex gap-3">
                  {(["draft", "active", "archived"] as CourseStatus[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatus(s)}
                      className="flex-1 py-2.5 rounded-xl font-body text-sm font-semibold capitalize transition-all duration-200"
                      style={{
                        border: `2px solid ${status === s ? "var(--saffron)" : "var(--border-gold)"}`,
                        background: status === s ? "var(--saffron-pale)" : "#fff",
                        color: status === s ? "var(--saffron)" : "var(--text-muted)",
                        cursor: "pointer",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Save button */}
              <button
                onClick={handleSave}
                disabled={saving}
                className="btn-primary justify-center w-full"
                style={{ fontSize: "15px", padding: "14px", marginTop: "4px", opacity: saving ? 0.7 : 1 }}
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  editing ? "Save Changes" : "Create Course"
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
