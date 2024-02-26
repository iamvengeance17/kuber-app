import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface TupipversayState {
  isAnniversaryLoading: boolean;
  errorAnniversary: any | null;
  tudipversaryData: any | null;
}

const initialState: TupipversayState = {
  isAnniversaryLoading: false,
  errorAnniversary: null,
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
  name: 'userAnniversary',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(fetchtudipversaryData.pending, (state) => {
        state.isAnniversaryLoading = true;
        state.errorAnniversary = null;
      })
      .addCase(fetchtudipversaryData.fulfilled, (state, action) => {
        state.isAnniversaryLoading = false;
        state.errorAnniversary = null;
        state.tudipversaryData = action.payload;
      })
      .addCase(fetchtudipversaryData.rejected, (state, action) => {
        state.isAnniversaryLoading = false;
        state.errorAnniversary = action.payload;
      });
  },
});

export const dashboardTudipversaryData = (state: { tudipversary: TupipversayState }) => state.tudipversary;

export default tudipversarySlice.reducer;
