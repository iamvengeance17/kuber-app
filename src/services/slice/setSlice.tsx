import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet, httpPost } from '../../utils/http';

interface SetsState {
  isLoading: boolean;
  error: any | null;
  sets: any | null;
}

const initialState: SetsState = {
  isLoading: false,
  error: null,
  sets: null,
};

export const getSets = createAsyncThunk(
  'user/sets',
  async ( url:string,{ rejectWithValue }) => {
    try {
      const response:any = await httpGet(url);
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

const setsSlice = createSlice({
  name: 'sets',
  initialState,
  reducers: {
    showData:(state)=>{
      state.sets = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSets.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.sets = action.payload;
      })
      .addCase(getSets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});

export const {showData} = setsSlice.actions
export const setsData = (state: { setsData: SetsState }) => state.setsData;

export default setsSlice.reducer;
