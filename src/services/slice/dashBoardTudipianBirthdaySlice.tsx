import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface TupipBirthdayState {
  isLoading: boolean;
  error: any | null;
  tudipBirthdayData: any | null;
}

const initialState: TupipBirthdayState = {
  isLoading: false,
  error: null,
  tudipBirthdayData: null,
};

export const fetchtudipBirthdayData = createAsyncThunk(
  'user/fetchBirthdayData',
  async (url: string, { rejectWithValue }) => {
    try {
      const response:any = await httpGet(url);
      return JSON.parse(response)?.data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data);
      } else {
        return rejectWithValue('An error occurred');
      }
    }
  }
);

const tudipBirthdaySlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(fetchtudipBirthdayData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchtudipBirthdayData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.tudipBirthdayData = action.payload;
      })
      .addCase(fetchtudipBirthdayData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const dashboardTudipBirthData = (state: { tudipians: TupipBirthdayState }) => state.tudipians;


export default tudipBirthdaySlice.reducer;
