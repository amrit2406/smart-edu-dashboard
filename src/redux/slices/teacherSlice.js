import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  topics: [],
  assignments: [],
  assessments: [],
  students: [],
  doubts: [],
  loading: false,
  error: null,
}

const teacherSlice = createSlice({
  name: 'teacher',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setTopics: (state, action) => {
      state.topics = action.payload
      state.loading = false
    },
    addTopic: (state, action) => {
      state.topics.push(action.payload)
    },
    updateTopic: (state, action) => {
      const index = state.topics.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) {
        state.topics[index] = action.payload
      }
    },
    deleteTopic: (state, action) => {
      state.topics = state.topics.filter((t) => t.id !== action.payload)
    },
    setAssignments: (state, action) => {
      state.assignments = action.payload
      state.loading = false
    },
    addAssignment: (state, action) => {
      state.assignments.push(action.payload)
    },
    updateAssignment: (state, action) => {
      const index = state.assignments.findIndex((a) => a.id === action.payload.id)
      if (index !== -1) {
        state.assignments[index] = action.payload
      }
    },
    deleteAssignment: (state, action) => {
      state.assignments = state.assignments.filter((a) => a.id !== action.payload)
    },
    setAssessments: (state, action) => {
      state.assessments = action.payload
      state.loading = false
    },
    addAssessment: (state, action) => {
      state.assessments.push(action.payload)
    },
    setStudents: (state, action) => {
      state.students = action.payload
      state.loading = false
    },
    setDoubts: (state, action) => {
      state.doubts = action.payload
      state.loading = false
    },
    resolveDoubt: (state, action) => {
      const index = state.doubts.findIndex((d) => d.id === action.payload)
      if (index !== -1) {
        state.doubts[index].resolved = true
      }
    },
  },
})

export const {
  setLoading,
  setError,
  setTopics,
  addTopic,
  updateTopic,
  deleteTopic,
  setAssignments,
  addAssignment,
  updateAssignment,
  deleteAssignment,
  setAssessments,
  addAssessment,
  setStudents,
  setDoubts,
  resolveDoubt,
} = teacherSlice.actions

export default teacherSlice.reducer
