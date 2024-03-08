import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface assetState {
  isLoading: boolean;
  error: any | null;
  asset: any | null;
}

const initialState: assetState = {
  isLoading: false,
  error: null,
  asset: null,
};

export const fetchAssetDetails = createAsyncThunk(
  'user/fetchAsset',
  async (url:string, { rejectWithValue }) => {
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

const AssetSlice = createSlice({
  name: 'userAsset',
  initialState,
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssetDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAssetDetails.fulfilled, (state, action) => {
        console.log("data asset list",action.payload);
        state.isLoading = false;
        state.error = null;
        state.asset = action.payload;
      })
      .addCase(fetchAssetDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const userAssetDetails = (state: { userAsset: assetState }) => state.userAsset;

export default AssetSlice.reducer;
