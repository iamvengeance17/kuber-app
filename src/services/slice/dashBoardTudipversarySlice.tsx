import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface TupipversayState {
  isLoading: boolean;
  error: any | null;
  tudipversaryData: any | null;
}

const initialState: TupipversayState = {
  isLoading: false,
  error: null,
  tudipversaryData: null,
};

export const fetchtudipversaryData = createAsyncThunk(
  'user/fetchAnnversaryData',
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

const tudipversarySlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(fetchtudipversaryData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchtudipversaryData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.tudipversaryData = action.payload;
      })
      .addCase(fetchtudipversaryData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const dashboardTudipversaryData = (state: { tudipversary: TupipversayState }) => state.tudipversary;

export default tudipversarySlice.reducer;
