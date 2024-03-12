import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet, httpPost } from '../../utils/http';

interface BackgroundInfoState {
  isLoading: boolean;
  error: any | null;
  backgroundInfo: any | null;
}

const initialState: BackgroundInfoState = {
  isLoading: false,
  error: null,
  backgroundInfo: null,
};

export const getBackgroundInfo = createAsyncThunk(
  'user/backgroundInfo',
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

const backgroundInfoSlice = createSlice({
  name: 'backgroundInfo',
  initialState,
  reducers: {
    showData:(state)=>{
      state.backgroundInfo = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getBackgroundInfo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getBackgroundInfo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.backgroundInfo = action.payload;
      })
      .addCase(getBackgroundInfo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});

export const {showData} = backgroundInfoSlice.actions
export const backgroundInfoData = (state: { backgroundInfoData: BackgroundInfoState }) => state.backgroundInfoData;

export default backgroundInfoSlice.reducer;
