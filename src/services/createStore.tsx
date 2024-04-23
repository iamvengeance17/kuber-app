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
import serviceRequestCardSlice from './slice/serviceRequestCardSlice'
import departmentSlice from './slice/deparmentSlice'
import requestSlice from './slice/requestSlice'
import assetDetailsSlice from './slice/assetDetailsSlice'
import backgroundInfoSlice from './slice/backgroundInfoSlice'
import setSlice from './slice/setSlice'
import skillsSlice from './slice/skillsSlice'


import employeeById from './slice/employeeById'
import drsEmployeeData from './slice/getDRsList'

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
    userFoodOrder:foodOrderSlice,
    serviceRequestData:serviceRequestCardSlice,
    department:departmentSlice,
    request:requestSlice,
    userAsset:assetDetailsSlice,
    backgroundInfoData:backgroundInfoSlice,
    skillData:skillsSlice,
    setsData:setSlice,
    employeeData:employeeById,
    drsEmployeeData:drsEmployeeData
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch