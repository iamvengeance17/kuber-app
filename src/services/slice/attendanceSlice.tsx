import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpPost } from '../../utils/http';
import apiConstant from '../../utils/constants/apiConstant';

interface AttendanceState {
  isLoading: boolean;
  error: any | null;
  attendanceData: any | null;
}

const initialState: AttendanceState = {
  isLoading: false,
  error: null,
  attendanceData: null,
};

export const postAttendanceData = createAsyncThunk(
  'user/attendanceData',
  async (payload, { rejectWithValue }) => {
    try {
      const response:any = await httpPost(apiConstant.ATTENDANCEIN,payload);
      return JSON.parse(response).data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data);
      } else {
        return rejectWithValue('An error occurred');
      }
    }
  }
);

const userAttendanceInSlice = createSlice({
  name: 'userAttendance',
  initialState,
  reducers: {
    showData:(state)=>{
      state.attendanceData = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(postAttendanceData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(postAttendanceData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.attendanceData = action.payload;
      })
      .addCase(postAttendanceData.rejected, (state, action) => {
        
        state.isLoading = false;
        state.error = action.payload
      });
  },
});

export const {showData} = userAttendanceInSlice.actions
export const userAttendanceData = (state: { userAttendanceIn: AttendanceState }) => state.userAttendanceIn;

export default userAttendanceInSlice.reducer;
