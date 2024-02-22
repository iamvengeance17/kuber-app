import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface DashboardState {
  isLoading: boolean;
  error: any | null;
  userData: any | null;
}

const initialState: DashboardState = {
  isLoading: false,
  error: null,
  userData: null,
};

export const fetchUserDashBoardData = createAsyncThunk(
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

const dashboardSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserDashBoardData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserDashBoardData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.userData = action.payload;
      })
      .addCase(fetchUserDashBoardData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.data.error;
      });
  },
});


export const dashboardUser = (state: { user: DashboardState }) => state.user;

export default dashboardSlice.reducer;
