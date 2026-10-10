// ---------------------------------------------------------------------------
// Shared types for Guru Dashboard
// ---------------------------------------------------------------------------

export type LessonType = "lecture" | "practice" | "assessment" | "qa";

export type Lesson = {
  id: string;
  title: string;
  description: string;
  duration: number; // minutes
  type: LessonType;
};

export type CourseLevel = "beginner" | "intermediate" | "advanced";
export type CourseStatus = "draft" | "active" | "archived";

export type Course = {
  id: string;
  title: string;
  description: string;
  level: CourseLevel;
  language: string;
  maxStudents: number;
  pricePerSession: number;
  totalSessions: number;
  status: CourseStatus;
  emoji: string;
  syllabus: Lesson[];
  enrolledCount: number;
  createdAt: string;
};

export type Student = {
  id: string;
  name: string;
  emoji: string;
  email: string;
  location: string;
  enrolledCourse: string; // course id
  sessionsCompleted: number;
  totalSessions: number;
  nextSession: string;
  level: CourseLevel;
  rating: number | null;
  joinedAt: string;
};
