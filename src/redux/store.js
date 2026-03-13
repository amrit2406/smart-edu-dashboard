import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import teacherReducer from './slices/teacherSlice'
import studentReducer from './slices/studentSlice'
import lectureReducer from './slices/lectureSlice'
import analyticsReducer from './slices/analyticsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    teacher: teacherReducer,
    student: studentReducer,
    lecture: lectureReducer,
    analytics: analyticsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export default store
