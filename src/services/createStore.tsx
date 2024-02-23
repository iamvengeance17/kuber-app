import { configureStore } from '@reduxjs/toolkit'
import userSlice from './slice/loginSlice'
import attendanceHistorySlice from './slice/attendanceHistorySlice'
import dashBoardTudipversarySlice from './slice/dashBoardTudipversarySlice'
import dashBoardTudipianBirthdaySlice from './slice/dashBoardTudipianBirthdaySlice'
import foodMenuSlice from './slice/foodslice'


export const store = configureStore({
  reducer: {
    user : userSlice,
    tudipversary: dashBoardTudipversarySlice,
    tudipians : dashBoardTudipianBirthdaySlice,
    attendanceHistory: attendanceHistorySlice,
    userFood:foodMenuSlice,
    attendanHistory:attendanceHistorySlice

  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch