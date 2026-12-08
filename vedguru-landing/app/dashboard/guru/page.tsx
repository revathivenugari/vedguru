"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Calendar, Users, IndianRupee, Bell, LogOut,
  Star, ChevronRight, Clock, Plus, LayoutDashboard, GraduationCap,
} from "lucide-react";
import { signOut } from "@/lib/supabase";
import type { Course, Lesson } from "./types";
import { INITIAL_COURSES, INITIAL_STUDENTS, STATUS_CONFIG } from "./data";
import CourseCard from "./components/CourseCard";
import CreateCourseModal from "./components/CreateCourseModal";
import SyllabusBuilder from "./components/SyllabusBuilder";
import StudentsTab from "./components/StudentsTab";

// ── Tab type ────────────────────────────────────────────────────────────────
type Tab = "dashboard" | "courses" | "students";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Dashboard",  icon: <LayoutDashboard size={16} /> },
  { id: "courses",   label: "My Courses", icon: <BookOpen size={16} /> },
  { id: "students",  label: "Students",   icon: <GraduationCap size={16} /> },
];

const upcomingSessions = [
  { student: "Arjun Sharma", topic: "Sandhyavandanam — Day 4",  date: "Tomorrow",      time: "6:30 AM", level: "Beginner" },
  { student: "Karthik Iyer", topic: "Gayatri Mantra Practice",  date: "Wed, Aug 27",   time: "7:00 AM", level: "Intermediate" },
  { student: "Rahul Nair",   topic: "Sanskrit Pronunciation",   date: "Thu, Aug 28",   time: "8:00 AM", level: "Beginner" },
];

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 32 : -32 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir: number) => ({ opacity: 0, x: dir > 0 ? -32 : 32 }),
};

export default function GuruDashboard() {
  const router = useRouter();

  // ── State ──────────────────────────────────────────────────────────────────
  const [activeTab, setActiveTab]             = useState<Tab>("dashboard");
  const [tabDir, setTabDir]                   = useState(1);
  const [courses, setCourses]                 = useState<Course[]>(INITIAL_COURSES);
  const [students]                            = useState(INITIAL_STUDENTS);

  // Modals
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse]     = useState<Course | null>(null);
  const [syllabusOpen, setSyllabusOpen]       = useState(false);
  const [syllabusTarget, setSyllabusTarget]   = useState<Course | null>(null);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const switchTab = (tab: Tab) => {
    const order: Tab[] = ["dashboard", "courses", "students"];
    setTabDir(order.indexOf(tab) > order.indexOf(activeTab) ? 1 : -1);
    setActiveTab(tab);
  };

  const handleSignOut = async () => { await signOut(); router.replace("/"); };

  const openCreateCourse = () => { setEditingCourse(null); setCourseModalOpen(true); };
  const openEditCourse   = (c: Course) => { setEditingCourse(c); setCourseModalOpen(true); };
  const openSyllabus     = (c: Course) => { setSyllabusTarget(c); setSyllabusOpen(true); };

  const saveCourse = (course: Course) => {
    setCourses((prev) => {
      const exists = prev.find((c) => c.id === course.id);
      return exists ? prev.map((c) => (c.id === course.id ? course : c)) : [course, ...prev];
    });
    setCourseModalOpen(false);
  };

  const archiveCourse = (id: string) =>
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, status: "archived" } : c)));

  const saveSyllabus = (courseId: string, syllabus: Lesson[]) =>
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, syllabus, totalSessions: syllabus.length || c.totalSessions } : c))
    );

  // ── Derived stats ──────────────────────────────────────────────────────────
  const activeCourses  = courses.filter((c) => c.status === "active").length;
  const totalEnrolled  = courses.reduce((a, c) => a + c.enrolledCount, 0);

  return (
    <div className="min-h-screen" style={{ background: "var(--warm-white)" }}>

      {/* ── Top nav ─────────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-40 border-b"
        style={{ background: "#fff", borderColor: "var(--border-gold)" }}
      >
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, var(--saffron), var(--gold))" }}
            >
              <BookOpen size={15} color="#fff" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-xl" style={{ color: "var(--maroon)" }}>
              VedGuru
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span
              className="font-body text-xs font-semibold px-3 py-1.5 rounded-full hidden sm:block"
              style={{ background: "#FEF3C7", color: "#D97706", border: "1px solid #FDE68A" }}
            >
              ⏳ Verification Pending
            </span>
            <button
              className="p-2 rounded-full"
              style={{ background: "var(--gold-pale)", border: "none", cursor: "pointer", color: "var(--gold)" }}
            >
              <Bell size={18} />
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 font-body text-sm font-medium px-3 py-2 rounded-xl"
              style={{ background: "none", border: "1px solid var(--border-gold)", cursor: "pointer", color: "var(--text-muted)" }}
            >
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </div>

        {/* ── Tab bar ───────────────────────────────────────────────────────── */}
        <div
          className="max-w-5xl mx-auto px-5 flex gap-1 border-t"
          style={{ borderColor: "var(--border-gold)" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className="flex items-center gap-2 px-4 py-3 font-body text-sm font-medium transition-all duration-200 relative"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: activeTab === tab.id ? "var(--saffron)" : "var(--text-muted)",
              }}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  style={{ background: "var(--saffron)" }}
                  transition={{ duration: 0.25 }}
                />
              )}
              {/* Badge */}
              {tab.id === "courses" && (
                <span
                  className="font-body text-xs font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: "var(--saffron-pale)", color: "var(--saffron)", fontSize: "10px" }}
                >
                  {activeCourses}
                </span>
              )}
              {tab.id === "students" && (
                <span
                  className="font-body text-xs font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: "var(--saffron-pale)", color: "var(--saffron)", fontSize: "10px" }}
                >
                  {students.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      {/* ── Page content ────────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-5 py-8">
        <AnimatePresence mode="wait" custom={tabDir}>
          <motion.div
            key={activeTab}
            custom={tabDir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* DASHBOARD TAB                                                  */}
            {/* ══════════════════════════════════════════════════════════════ */}
            {activeTab === "dashboard" && (
              <div className="flex flex-col gap-6">
                {/* Welcome */}
                <div>
                  <span className="section-tag">🧘 Guru Dashboard</span>
                  <h1 className="font-display mt-3 mb-1" style={{ fontSize: "2rem", color: "var(--maroon)" }}>
                    Namaste, Guruji 🙏
                  </h1>
                  <p className="font-body text-base" style={{ color: "var(--text-muted)" }}>
                    You have {upcomingSessions.length} sessions scheduled this week.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: <Users size={20} />,      label: "Total Students",     value: students.length,  color: "var(--saffron)" },
                    { icon: <BookOpen size={20} />,   label: "Active Courses",     value: activeCourses,    color: "var(--gold)"    },
                    { icon: <IndianRupee size={20} />,label: "Earnings This Month",value: "₹4,500",         color: "var(--maroon)"  },
                    { icon: <Star size={20} />,        label: "Avg Rating",         value: "4.9 ★",          color: "#F59E0B"        },
                  ].map((s) => (
                    <div key={s.label} className="card p-5 flex flex-col gap-2">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: "var(--cream)", color: s.color }}>
                        {s.icon}
                      </div>
                      <p className="font-display font-bold text-2xl" style={{ color: s.color }}>{s.value}</p>
                      <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Upcoming sessions */}
                  <div className="lg:col-span-2 card p-6">
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="font-display text-xl" style={{ color: "var(--maroon)" }}>
                        <Calendar size={18} className="inline mr-2" style={{ color: "var(--saffron)" }} />
                        Upcoming Sessions
                      </h2>
                      <button
                        onClick={() => switchTab("students")}
                        className="font-body text-sm font-medium flex items-center gap-1"
                        style={{ background: "none", border: "none", cursor: "pointer", color: "var(--saffron)" }}
                      >
                        All students <ChevronRight size={14} />
                      </button>
                    </div>
                    <div className="flex flex-col gap-3">
                      {upcomingSessions.map((s) => (
                        <div
                          key={`${s.student}-${s.topic}`}
                          className="flex items-center gap-4 p-4 rounded-xl"
                          style={{ background: "var(--cream)", border: "1px solid var(--border-gold)" }}
                        >
                          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                            style={{ background: "var(--saffron-pale)" }}>
                            👤
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-body font-semibold text-sm" style={{ color: "var(--text-dark)" }}>{s.topic}</p>
                            <p className="font-body text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                              with {s.student} · {s.date}, {s.time}
                            </p>
                            <span
                              className="font-body text-xs font-semibold px-2 py-0.5 rounded-full mt-1 inline-block"
                              style={{ background: "var(--gold-pale)", color: "var(--gold)" }}
                            >
                              {s.level}
                            </span>
                          </div>
                          <button className="btn-primary flex-shrink-0" style={{ padding: "8px 16px", fontSize: "12px" }}>
                            Start
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right col */}
                  <div className="flex flex-col gap-5">
                    {/* Course quick stats */}
                    <div className="card p-5">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-display text-lg" style={{ color: "var(--maroon)" }}>My Courses</h3>
                        <button
                          onClick={() => switchTab("courses")}
                          className="font-body text-xs font-medium"
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--saffron)" }}
                        >
                          View all
                        </button>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {courses.filter(c => c.status !== "archived").slice(0, 3).map((c) => {
                          const st = STATUS_CONFIG[c.status];
                          return (
                            <div key={c.id} className="flex items-center gap-3">
                              <span className="text-xl">{c.emoji}</span>
                              <div className="flex-1 min-w-0">
                                <p className="font-body text-sm font-semibold truncate" style={{ color: "var(--text-dark)" }}>
                                  {c.title}
                                </p>
                                <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
                                  {c.enrolledCount} students
                                </p>
                              </div>
                              <span
                                className="font-body text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                                style={{ background: st.bg, color: st.color }}
                              >
                                {st.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <button
                        onClick={openCreateCourse}
                        className="flex items-center justify-center gap-2 w-full mt-4 py-2.5 rounded-xl font-body text-sm font-semibold transition-all duration-200"
                        style={{ border: "2px dashed var(--border-gold)", background: "transparent", color: "var(--text-muted)", cursor: "pointer" }}
                      >
                        <Plus size={14} /> New Course
                      </button>
                    </div>

                    {/* Earnings */}
                    <div className="card p-5">
                      <h3 className="font-display text-lg mb-4" style={{ color: "var(--maroon)" }}>
                        <IndianRupee size={15} className="inline mr-1" style={{ color: "var(--saffron)" }} />
                        Earnings
                      </h3>
                      {[
                        { label: "This Month", value: "₹4,500", delta: "+12%", deltaColor: "#16A34A" },
                        { label: "Last Month", value: "₹3,800", delta: "",     deltaColor: "" },
                        { label: "Total",      value: "₹18,200",delta: "",     deltaColor: "" },
                      ].map((e) => (
                        <div
                          key={e.label}
                          className="flex items-center justify-between py-2.5 border-b"
                          style={{ borderColor: "var(--border-gold)" }}
                        >
                          <p className="font-body text-sm" style={{ color: "var(--text-mid)" }}>{e.label}</p>
                          <div className="flex items-center gap-2">
                            <p className="font-display font-bold" style={{ color: "var(--saffron)" }}>{e.value}</p>
                            {e.delta && (
                              <span className="font-body text-xs font-semibold" style={{ color: e.deltaColor }}>
                                {e.delta}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                      <p className="font-body text-xs text-center mt-3" style={{ color: "var(--text-muted)" }}>
                        Payout on the 1st of each month.
                      </p>
                    </div>

                    {/* Quick links */}
                    <div className="card p-5">
                      <h3 className="font-display text-lg mb-3" style={{ color: "var(--maroon)" }}>Quick Actions</h3>
                      {[
                        { icon: <Plus size={14} />,      label: "Create New Course",    action: openCreateCourse },
                        { icon: <Clock size={14} />,     label: "Update Availability",  action: () => {} },
                        { icon: <Star size={14} />,      label: "View My Reviews",      action: () => {} },
                      ].map((l) => (
                        <button
                          key={l.label}
                          onClick={l.action}
                          className="flex items-center justify-between w-full py-2.5 border-b text-left"
                          style={{ background: "none", border: "none", borderBottom: "1px solid var(--border-gold)", cursor: "pointer", paddingBlock: "10px" }}
                        >
                          <span className="flex items-center gap-2 font-body text-sm" style={{ color: "var(--text-mid)" }}>
                            <span style={{ color: "var(--saffron)" }}>{l.icon}</span>
                            {l.label}
                          </span>
                          <ChevronRight size={14} style={{ color: "var(--text-muted)" }} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* COURSES TAB                                                    */}
            {/* ══════════════════════════════════════════════════════════════ */}
            {activeTab === "courses" && (
              <div className="flex flex-col gap-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="section-tag">My Courses</span>
                    <h1 className="font-display mt-3 mb-1" style={{ fontSize: "1.8rem", color: "var(--maroon)" }}>
                      Course Manager
                    </h1>
                    <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
                      {courses.filter(c => c.status === "active").length} active ·{" "}
                      {courses.filter(c => c.status === "draft").length} drafts ·{" "}
                      {totalEnrolled} students enrolled
                    </p>
                  </div>
                  <button
                    onClick={openCreateCourse}
                    className="btn-primary flex-shrink-0"
                    style={{ padding: "10px 20px", fontSize: "14px" }}
                  >
                    <Plus size={15} /> New Course
                  </button>
                </div>

                {/* Status filter pills */}
                <div className="flex gap-2 flex-wrap">
                  {[
                    { label: "All",      count: courses.length },
                    { label: "Active",   count: courses.filter(c => c.status === "active").length },
                    { label: "Draft",    count: courses.filter(c => c.status === "draft").length },
                    { label: "Archived", count: courses.filter(c => c.status === "archived").length },
                  ].map(({ label, count }) => (
                    <span
                      key={label}
                      className="font-body text-xs font-semibold px-3 py-1.5 rounded-full"
                      style={{
                        background: "var(--cream)",
                        color: "var(--text-mid)",
                        border: "1px solid var(--border-gold)",
                      }}
                    >
                      {label} ({count})
                    </span>
                  ))}
                </div>

                {/* Course grid */}
                {courses.length === 0 ? (
                  <div className="text-center py-20 flex flex-col items-center gap-4">
                    <span className="text-5xl">📚</span>
                    <h3 className="font-display text-xl" style={{ color: "var(--maroon)" }}>No courses yet</h3>
                    <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
                      Create your first course to start teaching students.
                    </p>
                    <button onClick={openCreateCourse} className="btn-primary" style={{ padding: "12px 24px" }}>
                      <Plus size={15} /> Create First Course
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {courses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        onEdit={openEditCourse}
                        onOpenSyllabus={openSyllabus}
                        onArchive={archiveCourse}
                      />
                    ))}
                    {/* Add new card */}
                    <button
                      onClick={openCreateCourse}
                      className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl transition-all duration-200"
                      style={{
                        border: "2px dashed var(--border-gold)",
                        background: "transparent",
                        cursor: "pointer",
                        minHeight: "220px",
                        color: "var(--text-muted)",
                      }}
                    >
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center"
                        style={{ background: "var(--cream)", border: "1px solid var(--border-gold)" }}
                      >
                        <Plus size={22} style={{ color: "var(--saffron)" }} />
                      </div>
                      <p className="font-body font-semibold text-sm">Add New Course</p>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* STUDENTS TAB                                                   */}
            {/* ══════════════════════════════════════════════════════════════ */}
            {activeTab === "students" && (
              <div className="flex flex-col gap-6">
                <div>
                  <span className="section-tag">My Students</span>
                  <h1 className="font-display mt-3 mb-1" style={{ fontSize: "1.8rem", color: "var(--maroon)" }}>
                    Student Manager
                  </h1>
                  <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
                    Track progress, sessions, and notes for all your students.
                  </p>
                </div>
                <StudentsTab students={students} courses={courses} />
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Modals ──────────────────────────────────────────────────────────── */}
      <CreateCourseModal
        open={courseModalOpen}
        editing={editingCourse}
        onClose={() => setCourseModalOpen(false)}
        onSave={saveCourse}
      />
      <SyllabusBuilder
        open={syllabusOpen}
        course={syllabusTarget}
        onClose={() => setSyllabusOpen(false)}
        onSave={saveSyllabus}
      />
    </div>
  );
}
