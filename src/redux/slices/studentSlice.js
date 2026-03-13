import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  assignments: [],
  tests: [],
  weakTopics: [],
  suggestedVideos: [],
  roadmap: [],
  leaderboard: [],
  loading: false,
  error: null,
}

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setAssignments: (state, action) => {
      state.assignments = action.payload
      state.loading = false
    },
    submitAssignment: (state, action) => {
      const index = state.assignments.findIndex((a) => a.id === action.payload.id)
      if (index !== -1) {
        state.assignments[index] = { ...state.assignments[index], ...action.payload }
      }
    },
    setTests: (state, action) => {
      state.tests = action.payload
      state.loading = false
    },
    completeTest: (state, action) => {
      const index = state.tests.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) {
        state.tests[index] = { ...state.tests[index], completed: true, ...action.payload }
      }
    },
    setWeakTopics: (state, action) => {
      state.weakTopics = action.payload
      state.loading = false
    },
    setSuggestedVideos: (state, action) => {
      state.suggestedVideos = action.payload
      state.loading = false
    },
    setRoadmap: (state, action) => {
      state.roadmap = action.payload
      state.loading = false
    },
    updateRoadmapProgress: (state, action) => {
      const index = state.roadmap.findIndex((r) => r.id === action.payload.id)
      if (index !== -1) {
        state.roadmap[index].completed = action.payload.completed
      }
    },
    setLeaderboard: (state, action) => {
      state.leaderboard = action.payload
      state.loading = false
    },
  },
})

export const {
  setLoading,
  setError,
  setAssignments,
  submitAssignment,
  setTests,
  completeTest,
  setWeakTopics,
  setSuggestedVideos,
  setRoadmap,
  updateRoadmapProgress,
  setLeaderboard,
} = studentSlice.actions

export default studentSlice.reducer
