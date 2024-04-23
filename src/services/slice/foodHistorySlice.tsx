import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface foodHistoryState {
  isLoading: boolean;
  error: any | null;
  foodHistoryData: any | null;
}

const initialState: foodHistoryState = {
  isLoading: false,
  error: null,
  foodHistoryData: null,
};

export const fetchUserFoodHistory = createAsyncThunk(
  'user/foodHistoryData',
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

const foodHistorySlice = createSlice({
  name: 'userFoodHistory',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserFoodHistory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserFoodHistory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.foodHistoryData = action.payload;
      })
      .addCase(fetchUserFoodHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const userFoodHistory = (state: { foodHistory: foodHistoryState }) => state.foodHistory;

export default foodHistorySlice.reducer;
