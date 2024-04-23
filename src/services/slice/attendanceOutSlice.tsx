import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpPost } from '../../utils/http';
import apiConstant from '../../utils/constants/apiConstant';

interface AttendanceOutState {
  isOutLoading: boolean;
  outError: any | null;
  attendanceOutData: any | null;
}

const initialState: AttendanceOutState = {
  isOutLoading: false,
  outError: null,
  attendanceOutData: null,
};

export const postAttendanceOutData = createAsyncThunk(
  'user/attendanceOutData',
  async (payload,{ rejectWithValue }) => {
    try {
      const response:any = await httpPost(apiConstant.ATTENDANCEOUT,payload);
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

const userAttendanceOutSlice = createSlice({
  name: 'userAttendanceOut',
  initialState,
  reducers: {
    showUserQr:(state)=>{
      state.attendanceOutData = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(postAttendanceOutData.pending, (state) => {
        state.isOutLoading = true;
        state.outError = null;
      })
      .addCase(postAttendanceOutData.fulfilled, (state, action) => {
        state.isOutLoading = false;
        state.outError = null;
        state.attendanceOutData = action.payload;
      })
      .addCase(postAttendanceOutData.rejected, (state, action) => {
        state.isOutLoading = false;
        state.outError = action.payload
      });
  },
});

export const {showUserQr} = userAttendanceOutSlice.actions
export const userAttendanceOutData = (state: { userAttendanceOut: AttendanceOutState }) => state.userAttendanceOut;

export default userAttendanceOutSlice.reducer;
