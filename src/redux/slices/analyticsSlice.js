import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  performanceData: null,
  progressData: null,
  rankingData: null,
  overviewStats: null,
  loading: false,
  error: null,
}

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setPerformanceData: (state, action) => {
      state.performanceData = action.payload
      state.loading = false
    },
    setProgressData: (state, action) => {
      state.progressData = action.payload
      state.loading = false
    },
    setRankingData: (state, action) => {
      state.rankingData = action.payload
      state.loading = false
    },
    setOverviewStats: (state, action) => {
      state.overviewStats = action.payload
      state.loading = false
    },
    clearAnalytics: (state) => {
      state.performanceData = null
      state.progressData = null
      state.rankingData = null
      state.overviewStats = null
    },
  },
})

export const {
  setLoading,
  setError,
  setPerformanceData,
  setProgressData,
  setRankingData,
  setOverviewStats,
  clearAnalytics,
} = analyticsSlice.actions

export default analyticsSlice.reducer
