import { configureStore } from '@reduxjs/toolkit'
import userSlice from './slice/loginSlice'
import dashBoardSlice from './slice/dashBoardSlice'
import attendanceHistorySlice from './slice/attendanceHistorySlice'
import  foodMenuData  from './slice/foodslice'

export const store = configureStore({
  reducer: {
    user : userSlice,
    dashboard: dashBoardSlice,
    attendanceHistory: attendanceHistorySlice,
    food:foodMenuData

  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch