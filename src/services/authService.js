import api from './api'

// Mock user data for demo purposes
const mockUsers = {
  teacher: {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'teacher@smartedu.com',
    role: 'teacher',
    avatar: null,
    department: 'Computer Science',
  },
  student: {
    id: '2',
    name: 'Alex Thompson',
    email: 'student@smartedu.com',
    role: 'student',
    avatar: null,
    grade: 'Grade 12',
    rank: 5,
  },
}

export const authService = {
  login: async (credentials) => {
    // For demo: simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const { email, password, role } = credentials
        if (password === 'demo123') {
          const user = mockUsers[role]
          if (user) {
            localStorage.setItem('token', 'demo-token-' + role)
            resolve({ user, token: 'demo-token-' + role })
          } else {
            reject(new Error('Invalid role'))
          }
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 800)
    })
  },

  register: async (userData) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Registration successful' })
      }, 800)
    })
  },

  logout: async () => {
    localStorage.removeItem('token')
    return { success: true }
  },

  getCurrentUser: async () => {
    const token = localStorage.getItem('token')
    if (!token) return null
    
    // Extract role from token for demo
    const role = token.includes('teacher') ? 'teacher' : 'student'
    return mockUsers[role]
  },

  updateProfile: async (userData) => {
    return api.put('/auth/profile', userData)
  },

  changePassword: async (passwordData) => {
    return api.put('/auth/password', passwordData)
  },
}

export default authService
