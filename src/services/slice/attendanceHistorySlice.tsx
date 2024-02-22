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
  'user/fetchData',
  async (url:string, { rejectWithValue }) => {
    try {
      const response = await httpGet(url);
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
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserAttendanceHistory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserAttendanceHistory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.attendanceHistoryData = action.payload;
      })
      .addCase(fetchUserAttendanceHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.data.error;
      });
  },
});


export const userAttendanceHistory = (state: { user: AttendanceHistoryState }) => state.user;

export default attendanceHistorySlice.reducer;
