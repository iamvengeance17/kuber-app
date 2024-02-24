import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpPost } from '../../utils/http';

interface foodOrderState {
  isLoading: boolean;
  error: any | null;
  foodOrderData: any | null;
}

const initialState: foodOrderState = {
  isLoading: false,
  error: null,
  foodOrderData: null,
};

export const postFoodOrderData = createAsyncThunk(
  'user/FoodOrderData',
  async (payload: { url:any,data:any}, { rejectWithValue }) => {
    try {
      const response:any = await httpPost( payload.url,payload.data);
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

const userFoodOrderSlice = createSlice({
  name: 'userFoodOrder',
  initialState,
  reducers: {
    showQRCode:(state)=>{
      state.foodOrderData = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(postFoodOrderData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(postFoodOrderData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.foodOrderData = action.payload;
      })
      .addCase(postFoodOrderData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});

export const {showQRCode} = userFoodOrderSlice.actions
export const userFoodOrderData = (state: { userFoodOrder: foodOrderState }) => state.userFoodOrder;

export default userFoodOrderSlice.reducer;
