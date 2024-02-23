import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface AttendanceHistoryState {
  isLoading: boolean;
  error: any | null;
  attendanceHistoryData: any | null;
}

const initialState: AttendanceHistoryState = {
  isLoading: false,
  error: null,
  attendanceHistoryData: null,
};

export const fetchUserAttendanceHistory = createAsyncThunk(
  'user/attendanceHistoryData',
  async (url:string, { rejectWithValue }) => {
    try {
      const response : any  = await httpGet(url);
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

const attendanceHistorySlice = createSlice({
  name: 'userAttendanceHistory',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserAttendanceHistory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserAttendanceHistory.fulfilled, (state, action) => {
        console.log(action.payload,"data new container");
        state.isLoading = false;
        state.error = null;
        state.attendanceHistoryData = action.payload;
      })
      .addCase(fetchUserAttendanceHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const userAttendanceHistory = (state: { attendanHistory: AttendanceHistoryState }) => state.attendanHistory;

export default attendanceHistorySlice.reducer;
