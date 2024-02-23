// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// import { httpGet } from '../../utils/http';

// interface AttendanceState {
//   isLoading: boolean;
//   error: any | null;
//   userQrCode: any | null;
// }

// const initialState: AttendanceState = {
//   isLoading: false,
//   error: null,
//   userQrCode: null,
// };

// export const fetchUserQrCode = createAsyncThunk(
//   'user/attendanceQrData',
//   async (url:string, { rejectWithValue }) => {
//     try {
//       const response:any = await httpGet(url);
//       return JSON.parse(response).data;
//     } catch (error: any) {
//       if (error.response && error.response.data) {
//         return rejectWithValue(error.response.data);
//       } else {
//         return rejectWithValue('An error occurred');
//       }
//     }
//   }
// );

// const attendanceSlice = createSlice({
//   name: 'userAttendanecheckin',
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchUserQrCode.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchUserQrCode.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.error = null;
//         state.userQrCode = action.payload;
//       })
//       .addCase(fetchUserQrCode.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload?.data.error;
//       });
//   },
// });


// export const userAttendanceQrCode = (state: { user: AttendanceState }) => state.user;

// export default attendanceSlice.reducer;
