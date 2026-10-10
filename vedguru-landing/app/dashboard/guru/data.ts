import type { Course, Student } from "./types";

// ---------------------------------------------------------------------------
// Seed data — used as initial state in the dashboard
// ---------------------------------------------------------------------------

export const INITIAL_COURSES: Course[] = [
  {
    id: "course-001",
    title: "Sandhyavandanam Basics",
    description:
      "A structured 12-session course covering the complete Sandhyavandanam ritual — morning, afternoon, and evening — with correct pronunciation, mudras, and meaning.",
    level: "beginner",
    language: "Tamil",
    maxStudents: 5,
    pricePerSession: 400,
    totalSessions: 12,
    status: "active",
    emoji: "🌅",
    enrolledCount: 3,
    createdAt: "2026-07-01",
    syllabus: [
      { id: "l-001", title: "Introduction to Sandhyavandanam", description: "History, significance and overview of the three-time ritual", duration: 45, type: "lecture" },
      { id: "l-002", title: "Achamanam — Ritual Sipping", description: "Correct method, mantras and meaning of Achamanam", duration: 45, type: "practice" },
      { id: "l-003", title: "Marjanam & Pranayamam", description: "Sprinkling water and breath control with Gayatri", duration: 50, type: "practice" },
      { id: "l-004", title: "Arghya Pradanam — Morning", description: "Offering water to the sun at sunrise with proper stance", duration: 60, type: "practice" },
      { id: "l-005", title: "Gayatri Japa — Part 1", description: "Correct svara (tonal accent) for Gayatri Mantra", duration: 60, type: "practice" },
      { id: "l-006", title: "Gayatri Japa — Part 2 & Count", description: "108 repetitions, mala usage and concentration techniques", duration: 60, type: "practice" },
      { id: "l-007", title: "Madhyahnika Sandhya", description: "The midday ritual — differences and special mantras", duration: 50, type: "lecture" },
      { id: "l-008", title: "Sayam Sandhya", description: "Evening ritual, Pradosham timing and significance", duration: 50, type: "practice" },
      { id: "l-009", title: "Common Mistakes & Corrections", description: "Review of errors, pronunciation refinement", duration: 45, type: "qa" },
      { id: "l-010", title: "Meaning Deep Dive", description: "Sanskrit meaning of each mantra — why we say what we say", duration: 60, type: "lecture" },
      { id: "l-011", title: "Full Run-Through Practice", description: "Complete Sandhyavandanam from start to finish without prompts", duration: 60, type: "practice" },
      { id: "l-012", title: "Assessment & Certification", description: "Final assessment, Q&A and completion certificate", duration: 45, type: "assessment" },
    ],
  },
  {
    id: "course-002",
    title: "Gayatri Mantra Mastery",
    description:
      "Deep-dive into the Gayatri Mantra — correct Vedic pronunciation with svaras, meaning of each word, and integration into daily practice.",
    level: "beginner",
    language: "Tamil",
    maxStudents: 8,
    pricePerSession: 350,
    totalSessions: 8,
    status: "active",
    emoji: "🌟",
    enrolledCount: 5,
    createdAt: "2026-07-15",
    syllabus: [
      { id: "l-101", title: "What is the Gayatri Mantra?", description: "Origin, Vedic context, and who can chant it", duration: 45, type: "lecture" },
      { id: "l-102", title: "Devanagari Script Reading", description: "Reading the mantra character by character", duration: 50, type: "practice" },
      { id: "l-103", title: "Udatta, Anudatta & Svarita", description: "The three tonal accents — how to produce them correctly", duration: 60, type: "practice" },
      { id: "l-104", title: "Word-by-Word Meaning", description: "Complete Sanskrit breakdown of all 24 syllables", duration: 60, type: "lecture" },
      { id: "l-105", title: "Japa Practice — Slow Speed", description: "Repetition at slow pace with corrections", duration: 60, type: "practice" },
      { id: "l-106", title: "Japa Practice — Normal Speed", description: "Building fluency and muscle memory", duration: 60, type: "practice" },
      { id: "l-107", title: "Vyahritis & Pranava", description: "Om, Bhur Bhuva Svah — correct pronunciation", duration: 45, type: "practice" },
      { id: "l-108", title: "Final Assessment", description: "Solo recitation, feedback and completion", duration: 45, type: "assessment" },
    ],
  },
  {
    id: "course-003",
    title: "Daily Home Puja",
    description:
      "Learn to set up and conduct proper daily home puja — deities, samagri, mantras, and the correct sequence of offerings.",
    level: "beginner",
    language: "Telugu",
    maxStudents: 6,
    pricePerSession: 450,
    totalSessions: 10,
    status: "draft",
    emoji: "🪔",
    enrolledCount: 0,
    createdAt: "2026-08-01",
    syllabus: [
      { id: "l-201", title: "Setting Up the Puja Space", description: "What you need, idol placement, cleanliness rules", duration: 45, type: "lecture" },
      { id: "l-202", title: "Panchamahayagna Introduction", description: "The five daily sacrifices every householder must perform", duration: 50, type: "lecture" },
    ],
  },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: "stu-001",
    name: "Arjun Sharma",
    emoji: "👦",
    email: "arjun@example.com",
    location: "Bengaluru",
    enrolledCourse: "course-001",
    sessionsCompleted: 4,
    totalSessions: 12,
    nextSession: "Tomorrow, 6:30 AM",
    level: "beginner",
    rating: null,
    joinedAt: "2026-07-10",
  },
  {
    id: "stu-002",
    name: "Karthik Iyer",
    emoji: "👨",
    email: "karthik@example.com",
    location: "Chennai",
    enrolledCourse: "course-002",
    sessionsCompleted: 7,
    totalSessions: 8,
    nextSession: "Wed, 7:00 AM",
    level: "beginner",
    rating: 5,
    joinedAt: "2026-07-18",
  },
  {
    id: "stu-003",
    name: "Meena Rao",
    emoji: "👩",
    email: "meena@example.com",
    location: "Hyderabad",
    enrolledCourse: "course-002",
    sessionsCompleted: 8,
    totalSessions: 8,
    nextSession: "—",
    level: "beginner",
    rating: 5,
    joinedAt: "2026-07-20",
  },
  {
    id: "stu-004",
    name: "Suresh Naidu",
    emoji: "👴",
    email: "suresh@example.com",
    location: "Tirupati",
    enrolledCourse: "course-001",
    sessionsCompleted: 2,
    totalSessions: 12,
    nextSession: "Thu, 8:00 AM",
    level: "beginner",
    rating: null,
    joinedAt: "2026-08-05",
  },
  {
    id: "stu-005",
    name: "Priya Venkat",
    emoji: "👧",
    email: "priya@example.com",
    location: "Mysuru",
    enrolledCourse: "course-001",
    sessionsCompleted: 1,
    totalSessions: 12,
    nextSession: "Fri, 6:30 AM",
    level: "beginner",
    rating: null,
    joinedAt: "2026-08-10",
  },
];

export const LANGUAGES = ["Tamil", "Telugu", "Kannada", "Sanskrit", "Hindi", "English", "Malayalam"];
export const LESSON_TYPES = ["lecture", "practice", "assessment", "qa"] as const;
export const LEVEL_LABELS: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};
export const STATUS_CONFIG = {
  active:   { label: "Active",   bg: "#DCFCE7", color: "#16A34A" },
  draft:    { label: "Draft",    bg: "#FEF3C7", color: "#D97706" },
  archived: { label: "Archived", bg: "#F3F4F6", color: "#6B7280" },
};
export const LESSON_TYPE_CONFIG = {
  lecture:    { label: "Lecture",    bg: "var(--gold-pale)",    color: "var(--gold)",    icon: "📖" },
  practice:   { label: "Practice",   bg: "var(--saffron-pale)", color: "var(--saffron)", icon: "🔁" },
  assessment: { label: "Assessment", bg: "#FAE8E8",             color: "var(--maroon)",  icon: "📝" },
  qa:         { label: "Q&A",        bg: "#EFF6FF",             color: "#2563EB",        icon: "💬" },
};
