import api from './api'

// Mock analytics data
const mockPerformanceData = [
  { month: 'Jan', score: 72, attendance: 85 },
  { month: 'Feb', score: 78, attendance: 90 },
  { month: 'Mar', score: 74, attendance: 88 },
  { month: 'Apr', score: 82, attendance: 92 },
  { month: 'May', score: 85, attendance: 95 },
  { month: 'Jun', score: 88, attendance: 93 },
]

const mockLeaderboard = [
  { rank: 1, name: 'Emma Wilson', score: 98, avatar: null },
  { rank: 2, name: 'James Chen', score: 96, avatar: null },
  { rank: 3, name: 'Sofia Martinez', score: 94, avatar: null },
  { rank: 4, name: 'Liam Johnson', score: 92, avatar: null },
  { rank: 5, name: 'Alex Thompson', score: 90, avatar: null },
  { rank: 6, name: 'Olivia Brown', score: 88, avatar: null },
  { rank: 7, name: 'Noah Davis', score: 86, avatar: null },
  { rank: 8, name: 'Ava Taylor', score: 84, avatar: null },
  { rank: 9, name: 'William Lee', score: 82, avatar: null },
  { rank: 10, name: 'Isabella Kim', score: 80, avatar: null },
]

const mockWeakTopics = [
  { id: '1', topic: 'Recursion', score: 45, improvement: 12 },
  { id: '2', topic: 'Dynamic Programming', score: 52, improvement: 8 },
  { id: '3', topic: 'Graph Algorithms', score: 58, improvement: 15 },
  { id: '4', topic: 'Tree Traversals', score: 62, improvement: 10 },
]

export const analyticsService = {
  getPerformanceData: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockPerformanceData), 500)
    })
  },

  getLeaderboard: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockLeaderboard), 500)
    })
  },

  getWeakTopics: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockWeakTopics), 500)
    })
  },

  getStudentStats: async (studentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalScore: 856,
          averageScore: 85.6,
          totalAssignments: 24,
          completedAssignments: 22,
          totalTests: 12,
          completedTests: 12,
          attendance: 92,
          rank: 5,
          totalStudents: 150,
        })
      }, 500)
    })
  },

  getTeacherStats: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalStudents: 156,
          totalLectures: 48,
          upcomingLectures: 5,
          totalAssignments: 32,
          pendingGrading: 18,
          averageAttendance: 89,
          averagePerformance: 78,
        })
      }, 500)
    })
  },

  getClassPerformance: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { topic: 'Arrays', average: 85, highest: 100, lowest: 45 },
          { topic: 'Linked Lists', average: 78, highest: 95, lowest: 40 },
          { topic: 'Stacks', average: 82, highest: 98, lowest: 50 },
          { topic: 'Queues', average: 80, highest: 96, lowest: 48 },
          { topic: 'Trees', average: 72, highest: 92, lowest: 35 },
          { topic: 'Graphs', average: 68, highest: 90, lowest: 30 },
        ])
      }, 500)
    })
  },

  getSuggestedVideos: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            title: 'Understanding Recursion in 10 Minutes',
            duration: '10:34',
            thumbnail: null,
            topic: 'Recursion',
          },
          {
            id: '2',
            title: 'Dynamic Programming Made Easy',
            duration: '15:22',
            thumbnail: null,
            topic: 'Dynamic Programming',
          },
          {
            id: '3',
            title: 'Graph Algorithms Explained',
            duration: '20:15',
            thumbnail: null,
            topic: 'Graph Algorithms',
          },
        ])
      }, 500)
    })
  },

  getStudyRoadmap: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: '1', topic: 'Review Recursion Basics', completed: true, priority: 'high' },
          { id: '2', topic: 'Practice Recursion Problems', completed: true, priority: 'high' },
          { id: '3', topic: 'Learn Memoization', completed: false, priority: 'high' },
          { id: '4', topic: 'Intro to DP', completed: false, priority: 'medium' },
          { id: '5', topic: 'DP Problem Practice', completed: false, priority: 'medium' },
          { id: '6', topic: 'Graph Representation', completed: false, priority: 'low' },
        ])
      }, 500)
    })
  },
}

export default analyticsService
