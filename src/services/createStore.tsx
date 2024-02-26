import { configureStore } from '@reduxjs/toolkit'
import userSlice from './slice/loginSlice'
import attendanceHistorySlice from './slice/attendanceHistorySlice'
import dashBoardTudipversarySlice from './slice/dashBoardTudipversarySlice'
import dashBoardTudipianBirthdaySlice from './slice/dashBoardTudipianBirthdaySlice'
import foodMenuSlice from './slice/foodslice'
import userAttendanceSlice from './slice/attendanceSlice'
import attendanceOutSlice from './slice/attendanceOutSlice'
import foodHistorySlice from './slice/foodHistorySlice'
import foodOrderSlice from './slice/foodOrderSlice'

export const store = configureStore({
  reducer: {
    user : userSlice,
    tudipversary: dashBoardTudipversarySlice,
    tudipians : dashBoardTudipianBirthdaySlice,
    attendanceHistory: attendanceHistorySlice,
    userFood:foodMenuSlice,
    attendanHistory:attendanceHistorySlice,
    userAttendanceIn:userAttendanceSlice,
    userAttendanceOut:attendanceOutSlice,
    foodHistory:foodHistorySlice,
    userFoodOrder:foodOrderSlice
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch