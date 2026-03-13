import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  lectures: [],
  liveLectures: [],
  recordedLectures: [],
  currentLecture: null,
  loading: false,
  error: null,
}

const lectureSlice = createSlice({
  name: 'lecture',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setLectures: (state, action) => {
      state.lectures = action.payload
      state.loading = false
    },
    setLiveLectures: (state, action) => {
      state.liveLectures = action.payload
      state.loading = false
    },
    setRecordedLectures: (state, action) => {
      state.recordedLectures = action.payload
      state.loading = false
    },
    addLecture: (state, action) => {
      state.lectures.push(action.payload)
    },
    updateLecture: (state, action) => {
      const index = state.lectures.findIndex((l) => l.id === action.payload.id)
      if (index !== -1) {
        state.lectures[index] = action.payload
      }
    },
    deleteLecture: (state, action) => {
      state.lectures = state.lectures.filter((l) => l.id !== action.payload)
    },
    setCurrentLecture: (state, action) => {
      state.currentLecture = action.payload
    },
    startLecture: (state, action) => {
      const index = state.lectures.findIndex((l) => l.id === action.payload)
      if (index !== -1) {
        state.lectures[index].status = 'live'
        state.currentLecture = state.lectures[index]
      }
    },
    endLecture: (state, action) => {
      const index = state.lectures.findIndex((l) => l.id === action.payload)
      if (index !== -1) {
        state.lectures[index].status = 'completed'
        state.currentLecture = null
      }
    },
  },
})

export const {
  setLoading,
  setError,
  setLectures,
  setLiveLectures,
  setRecordedLectures,
  addLecture,
  updateLecture,
  deleteLecture,
  setCurrentLecture,
  startLecture,
  endLecture,
} = lectureSlice.actions

export default lectureSlice.reducer
