export const ROLES = {
  TEACHER: 'teacher',
  STUDENT: 'student',
  ADMIN: 'admin',
}

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const LECTURE_STATUS = {
  SCHEDULED: 'scheduled',
  LIVE: 'live',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
}

export const ASSIGNMENT_STATUS = {
  PENDING: 'pending',
  SUBMITTED: 'submitted',
  GRADED: 'graded',
  OVERDUE: 'overdue',
}

export const TEST_STATUS = {
  UPCOMING: 'upcoming',
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
}

export const SIDEBAR_LINKS = {
  teacher: [
    { name: 'Dashboard', path: '/teacher', icon: 'dashboard' },
    { name: 'Topics', path: '/teacher/topics', icon: 'topics' },
    { name: 'Lectures', path: '/teacher/lectures', icon: 'lectures' },
    { name: 'Assignments', path: '/teacher/assignments', icon: 'assignments' },
    { name: 'Assessments', path: '/teacher/assessments', icon: 'assessments' },
    { name: 'Students', path: '/teacher/students', icon: 'students' },
    { name: 'Feedback', path: '/teacher/feedback', icon: 'feedback' },
  ],
  student: [
    { name: 'Dashboard', path: '/student', icon: 'dashboard' },
    { name: 'Lectures', path: '/student/lectures', icon: 'lectures' },
    { name: 'Assignments', path: '/student/assignments', icon: 'assignments' },
    { name: 'Tests', path: '/student/tests', icon: 'tests' },
    { name: 'Weak Topics', path: '/student/weak-topics', icon: 'weakTopics' },
    { name: 'Analytics', path: '/student/analytics', icon: 'analytics' },
    { name: 'AI Tutor', path: '/student/tutor', icon: 'tutor' },
    { name: 'Leaderboard', path: '/student/leaderboard', icon: 'leaderboard' },
  ],
}

export const CHART_COLORS = {
  primary: '#f97316',
  secondary: '#0a0a0a',
  success: '#22c55e',
  warning: '#eab308',
  danger: '#ef4444',
  info: '#3b82f6',
  muted: '#9ca3af',
}
