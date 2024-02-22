import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface foodDataState {
  isLoading: boolean;
  error: any | null;
  foodMenu: string | any;
}

const initialState: foodDataState = {
  isLoading: false,
  error: null,
  foodMenu: null,
};

export const fetchFoodMenuData = createAsyncThunk(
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

const foodMenuSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFoodMenuData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFoodMenuData.fulfilled, (state, action) => {
        console.log(action.payload);
        
        state.isLoading = false;
        state.error = null;
        state.foodMenu = action.payload;
      })
      .addCase(fetchFoodMenuData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.data.error;
      });
  },
});


export const foodMenuData = (state: { user: foodDataState }) => state.user;

export default foodMenuSlice.reducer;
