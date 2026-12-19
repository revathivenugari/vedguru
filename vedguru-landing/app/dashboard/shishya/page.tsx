"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Calendar, TrendingUp, MessageCircle,
  LogOut, Bell, ChevronRight, LayoutDashboard,
  GraduationCap, FileText, Rss,
} from "lucide-react";
import { signOut, getMyProfile } from "@/lib/supabase";
import { ENROLLED_COURSE, SESSION_NOTES, MESSAGE_THREADS } from "./data";
import MyCourseTab  from "./components/MyCourseTab";
import NotesTab     from "./components/NotesTab";
import BlogTab      from "./components/BlogTab";
import MessagesTab  from "./components/MessagesTab";

// ── Tab definition ───────────────────────────────────────────────────────────
type Tab = "dashboard" | "course" | "notes" | "blog" | "messages";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={15} /> },
  { id: "course",    label: "My Course", icon: <GraduationCap size={15} /> },
  { id: "notes",     label: "Notes",     icon: <FileText size={15} /> },
  { id: "blog",      label: "Blog",      icon: <Rss size={15} /> },
  { id: "messages",  label: "Messages",  icon: <MessageCircle size={15} /> },
];

const TAB_ORDER: Tab[] = ["dashboard", "course", "notes", "blog", "messages"];

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 32 : -32 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir: number) => ({ opacity: 0, x: dir > 0 ? -32 : 32 }),
};

// ── Dashboard overview data ──────────────────────────────────────────────────
const upcomingSessions = [
  { guru: "Pandit Venkatesh Rao",    topic: "Gayatri Japa — Part 2 & Count", date: "Tomorrow",    time: "6:30 AM", emoji: "🧘" },
  { guru: "Pt. Subrahmanya Sharma",  topic: "Sanskrit Pronunciation Basics",  date: "Thu, Aug 28", time: "7:00 AM", emoji: "📿" },
];

const courseProgress = [
  { course: "Sandhyavandanam Basics", done: 5, total: 12, color: "var(--saffron)" },
  { course: "Gayatri Mantra Mastery", done: 2, total: 8,  color: "var(--gold)"    },
];

const recentArticles = [
  { title: "Why Sandhyavandanam Should Be Done at Sunrise",  time: "5 min" },
  { title: "The Meaning of the Gayatri Mantra — Word by Word", time: "6 min" },
];

const stats = [
  { label: "Sessions Done", value: "7"   },
  { label: "Hours Learned", value: "5.5" },
  { label: "Day Streak",    value: "3 🔥" },
  { label: "Topics Done",   value: "5"   },
];

// ── Component ────────────────────────────────────────────────────────────────
export default function ShishyaDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [tabDir, setTabDir]       = useState(1);
  const [applicationStatus, setApplicationStatus] = useState<string>("loading");
  const [reviewNote, setReviewNote] = useState<string | null>(null);
  const [studentName, setStudentName] = useState("Student");

  useEffect(() => {
    let active = true;
    fetch("/api/onboarding/shishya", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to load application status.");
        if (active) {
          setApplicationStatus(result.applicationStatus || "not_submitted");
          setReviewNote(result.reviewNote || null);
        }
      })
      .catch(() => { if (active) setApplicationStatus("not_submitted"); });
    return () => { active = false; };
  }, []);

  // Unread counts
  const unreadMessages = MESSAGE_THREADS.reduce((a, t) => a + t.unread, 0);
  const newNotes = SESSION_NOTES.length;

  const switchTab = (tab: Tab) => {
    setTabDir(TAB_ORDER.indexOf(tab) > TAB_ORDER.indexOf(activeTab) ? 1 : -1);
    setActiveTab(tab);
  };

  const handleSignOut = async () => { await signOut(); router.replace("/"); };

  // Students can explore the platform, but learning tabs stay hidden until admin approval.
  if (applicationStatus !== "approved") {
    const rejected = applicationStatus === "rejected";
    const notSubmitted = applicationStatus === "not_submitted";
    return (
      <div className="min-h-screen flex items-center justify-center px-5" style={{ background: "var(--warm-white)" }}>
        <div className="w-full max-w-xl rounded-2xl border bg-white p-8 text-center shadow-sm" style={{ borderColor: "var(--border-gold)" }}>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--gold-pale)" }}>
            <BookOpen size={25} style={{ color: "var(--saffron)" }} />
          </div>
          <p className="section-tag">Welcome to VedGuru</p>
          <h1 className="mt-3 font-display text-2xl" style={{ color: "var(--maroon)" }}>
            {applicationStatus === "loading" ? "Checking your application…" : rejected ? "Application needs attention" : notSubmitted ? "Complete your Shishya application" : "Your application is under review"}
          </h1>
          <p className="mt-3 text-sm leading-6" style={{ color: "var(--text-muted)" }}>
            {applicationStatus === "loading"
              ? "Please wait while we check your registration status."
              : rejected
                ? "Our team could not approve your application yet. Please contact VedGuru support for the next steps."
                : notSubmitted
                  ? "Please submit your Vedic background and parent details. You can explore VedGuru while our team reviews your application."
                  : "Thank you for submitting your details. Our team will verify your information and reach out to you. Course access will be enabled after approval."}
          </p>
          {reviewNote && <p className="mt-4 rounded-lg bg-amber-50 p-3 text-left text-sm text-stone-700">Admin note: {reviewNote}</p>}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {notSubmitted || applicationStatus === "pending" ? (
              <Link href="/onboarding/shishya" className="btn-primary" style={{ padding: "11px 20px" }}>
                {notSubmitted ? "Complete application" : "View / update application"}
              </Link>
            ) : null}
            <Link href="/" className="btn-outline" style={{ padding: "11px 20px" }}>Explore VedGuru</Link>
            <button onClick={handleSignOut} className="btn-outline" style={{ padding: "11px 20px" }}>Sign out</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--warm-white)" }}>

      {/* ── Top nav ──────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b"
        style={{ background: "#fff", borderColor: "var(--border-gold)" }}>
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, var(--saffron), var(--gold))" }}>
              <BookOpen size={15} color="#fff" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-xl" style={{ color: "var(--maroon)" }}>VedGuru</span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <button
              className="relative p-2 rounded-full"
              style={{ background: "var(--gold-pale)", border: "none", cursor: "pointer", color: "var(--gold)" }}
            >
              <Bell size={18} />
              {unreadMessages > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center font-body text-xs font-bold text-white"
                  style={{ background: "var(--saffron)", fontSize: "9px" }}>
                  {unreadMessages}
                </span>
              )}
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

        {/* ── Tab bar ──────────────────────────────────────────────────────── */}
        <div className="max-w-5xl mx-auto px-5 flex border-t overflow-x-auto"
          style={{ borderColor: "var(--border-gold)" }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className="flex items-center gap-1.5 px-4 py-3 font-body text-sm font-medium transition-all duration-200 relative whitespace-nowrap"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: activeTab === tab.id ? "var(--saffron)" : "var(--text-muted)",
              }}
            >
              {tab.icon}
              {tab.label}

              {/* Active underline */}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="shishya-tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  style={{ background: "var(--saffron)" }}
                  transition={{ duration: 0.25 }}
                />
              )}

              {/* Unread badges */}
              {tab.id === "messages" && unreadMessages > 0 && (
                <span className="font-body text-xs font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: "var(--saffron)", color: "#fff", fontSize: "10px" }}>
                  {unreadMessages}
                </span>
              )}
              {tab.id === "notes" && (
                <span className="font-body text-xs font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: "var(--saffron-pale)", color: "var(--saffron)", fontSize: "10px" }}>
                  {newNotes}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      {/* ── Page content ─────────────────────────────────────────────────────── */}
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
                  <span className="section-tag">📖 Student Dashboard</span>
                  <h1 className="font-display mt-3 mb-1" style={{ fontSize: "2rem", color: "var(--maroon)" }}>
                    Namaste, {studentName.split(" ")[0]} 🙏
                  </h1>
                  <p className="font-body text-base" style={{ color: "var(--text-muted)" }}>
                    You have {upcomingSessions.length} sessions coming up this week.
                  </p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((s) => (
                    <div key={s.label} className="card p-4 text-center">
                      <p className="font-display font-bold text-2xl" style={{ color: "var(--saffron)" }}>{s.value}</p>
                      <p className="font-body text-xs mt-1" style={{ color: "var(--text-muted)" }}>{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left col */}
                  <div className="lg:col-span-2 flex flex-col gap-5">

                    {/* Upcoming sessions */}
                    <div className="card p-6">
                      <div className="flex items-center justify-between mb-5">
                        <h2 className="font-display text-xl" style={{ color: "var(--maroon)" }}>
                          <Calendar size={17} className="inline mr-2" style={{ color: "var(--saffron)" }} />
                          Upcoming Sessions
                        </h2>
                        <button onClick={() => switchTab("course")}
                          className="font-body text-sm font-medium flex items-center gap-1"
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--saffron)" }}>
                          My course <ChevronRight size={14} />
                        </button>
                      </div>
                      <div className="flex flex-col gap-3">
                        {upcomingSessions.map((s) => (
                          <div key={s.topic} className="flex items-center gap-4 p-4 rounded-xl"
                            style={{ background: "var(--cream)", border: "1px solid var(--border-gold)" }}>
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                              style={{ background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))" }}>
                              {s.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-body font-semibold text-sm truncate" style={{ color: "var(--text-dark)" }}>
                                {s.topic}
                              </p>
                              <p className="font-body text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                                with {s.guru} · {s.date}, {s.time}
                              </p>
                            </div>
                            <button className="btn-primary flex-shrink-0" style={{ padding: "8px 16px", fontSize: "12px" }}>
                              Join
                            </button>
                          </div>
                        ))}
                        <button
                          className="flex items-center justify-center gap-2 p-3 rounded-xl font-body text-sm font-semibold w-full transition-all duration-200"
                          style={{ border: "2px dashed var(--border-gold)", background: "transparent", color: "var(--text-muted)", cursor: "pointer" }}
                        >
                          + Book a New Session
                        </button>
                      </div>
                    </div>

                    {/* Course progress */}
                    <div className="card p-6">
                      <div className="flex items-center justify-between mb-5">
                        <h2 className="font-display text-xl" style={{ color: "var(--maroon)" }}>
                          <TrendingUp size={17} className="inline mr-2" style={{ color: "var(--saffron)" }} />
                          Your Progress
                        </h2>
                        <button onClick={() => switchTab("course")}
                          className="font-body text-sm font-medium flex items-center gap-1"
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--saffron)" }}>
                          Full syllabus <ChevronRight size={14} />
                        </button>
                      </div>
                      <div className="flex flex-col gap-5">
                        {courseProgress.map((p) => (
                          <div key={p.course}>
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-body font-semibold text-sm" style={{ color: "var(--text-dark)" }}>{p.course}</p>
                              <p className="font-body text-xs font-semibold" style={{ color: p.color }}>
                                {p.done}/{p.total} sessions
                              </p>
                            </div>
                            <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ background: "var(--cream)" }}>
                              <motion.div
                                className="h-full rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${(p.done / p.total) * 100}%` }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                style={{ background: p.color }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right col */}
                  <div className="flex flex-col gap-5">
                    {/* Guru card */}
                    <div className="card p-5">
                      <h3 className="font-display text-lg mb-4" style={{ color: "var(--maroon)" }}>Your Guru</h3>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                          style={{ background: "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))",
                            border: "2px solid var(--border-gold)" }}>
                          🧘
                        </div>
                        <div>
                          <p className="font-body font-semibold text-sm" style={{ color: "var(--text-dark)" }}>
                            {ENROLLED_COURSE.guruName}
                          </p>
                          <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
                            Sandhyavandanam Expert
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => switchTab("messages")}
                        className="btn-outline w-full justify-center"
                        style={{ padding: "10px", fontSize: "13px" }}
                      >
                        <MessageCircle size={14} /> Message Guru
                      </button>
                    </div>

                    {/* Session notes quick-access */}
                    <div className="card p-5">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-display text-lg" style={{ color: "var(--maroon)" }}>
                          Recent Notes
                        </h3>
                        <button onClick={() => switchTab("notes")}
                          className="font-body text-xs font-medium"
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--saffron)" }}>
                          All notes
                        </button>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {SESSION_NOTES.slice(-2).reverse().map((note) => (
                          <button
                            key={note.id}
                            onClick={() => switchTab("notes")}
                            className="flex items-start gap-2.5 text-left w-full p-3 rounded-xl transition-all duration-200"
                            style={{ background: "var(--cream)", border: "1px solid var(--border-gold)", cursor: "pointer" }}
                          >
                            <FileText size={13} className="flex-shrink-0 mt-0.5" style={{ color: "var(--saffron)" }} />
                            <div className="min-w-0">
                              <p className="font-body text-xs font-semibold truncate" style={{ color: "var(--text-dark)" }}>
                                {note.lessonTitle}
                              </p>
                              <p className="font-body text-xs" style={{ color: "var(--text-muted)" }}>{note.date}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Blog quick-access */}
                    <div className="card p-5">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-display text-lg" style={{ color: "var(--maroon)" }}>
                          Read Today
                        </h3>
                        <button onClick={() => switchTab("blog")}
                          className="font-body text-xs font-medium"
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--saffron)" }}>
                          All articles
                        </button>
                      </div>
                      <div className="flex flex-col gap-3">
                        {recentArticles.map((a) => (
                          <button
                            key={a.title}
                            onClick={() => switchTab("blog")}
                            className="flex items-start justify-between gap-2 text-left w-full"
                            style={{ background: "none", border: "none", cursor: "pointer" }}
                          >
                            <p className="font-body text-sm leading-snug" style={{ color: "var(--text-mid)" }}>{a.title}</p>
                            <span className="font-body text-xs flex-shrink-0" style={{ color: "var(--text-muted)" }}>
                              {a.time}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* MY COURSE TAB                                                  */}
            {/* ══════════════════════════════════════════════════════════════ */}
            {activeTab === "course" && <MyCourseTab />}

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* NOTES TAB                                                      */}
            {/* ══════════════════════════════════════════════════════════════ */}
            {activeTab === "notes" && <NotesTab />}

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* BLOG TAB                                                       */}
            {/* ══════════════════════════════════════════════════════════════ */}
            {activeTab === "blog" && <BlogTab />}

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* MESSAGES TAB                                                   */}
            {/* ══════════════════════════════════════════════════════════════ */}
            {activeTab === "messages" && <MessagesTab />}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
