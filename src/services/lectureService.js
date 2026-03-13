import api from './api'

// Mock lecture data
const mockLectures = [
  {
    id: '1',
    title: 'Introduction to Data Structures',
    topic: 'Arrays and Linked Lists',
    scheduledAt: new Date(Date.now() + 86400000).toISOString(),
    duration: 60,
    status: 'scheduled',
    attendees: 45,
  },
  {
    id: '2',
    title: 'Object-Oriented Programming',
    topic: 'Classes and Inheritance',
    scheduledAt: new Date(Date.now() + 172800000).toISOString(),
    duration: 90,
    status: 'scheduled',
    attendees: 38,
  },
  {
    id: '3',
    title: 'Database Design Fundamentals',
    topic: 'SQL and Normalization',
    scheduledAt: new Date(Date.now() - 86400000).toISOString(),
    duration: 75,
    status: 'completed',
    attendees: 52,
    recordingUrl: '/recordings/db-fundamentals.mp4',
  },
]

export const lectureService = {
  getAllLectures: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockLectures), 500)
    })
  },

  getLiveLectures: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockLectures.filter((l) => l.status === 'live'))
      }, 500)
    })
  },

  getRecordedLectures: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockLectures.filter((l) => l.status === 'completed'))
      }, 500)
    })
  },

  getUpcomingLectures: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockLectures.filter((l) => l.status === 'scheduled'))
      }, 500)
    })
  },

  scheduleLecture: async (lectureData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newLecture = {
          id: Date.now().toString(),
          ...lectureData,
          status: 'scheduled',
          attendees: 0,
        }
        mockLectures.push(newLecture)
        resolve(newLecture)
      }, 500)
    })
  },

  startLecture: async (lectureId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lecture = mockLectures.find((l) => l.id === lectureId)
        if (lecture) {
          lecture.status = 'live'
          resolve(lecture)
        }
      }, 500)
    })
  },

  endLecture: async (lectureId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lecture = mockLectures.find((l) => l.id === lectureId)
        if (lecture) {
          lecture.status = 'completed'
          lecture.recordingUrl = `/recordings/${lectureId}.mp4`
          resolve(lecture)
        }
      }, 500)
    })
  },

  deleteLecture: async (lectureId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockLectures.findIndex((l) => l.id === lectureId)
        if (index !== -1) {
          mockLectures.splice(index, 1)
        }
        resolve({ success: true })
      }, 500)
    })
  },
}

export default lectureService
