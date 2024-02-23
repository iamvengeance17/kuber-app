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
  'user/foodMenuData',
  async (url:string, { rejectWithValue }) => {
    try {
      const response : any = await httpGet(url);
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
  name: 'userFoodMenu',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFoodMenuData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFoodMenuData.fulfilled, (state, action) => {
        console.log(action.payload,)
        state.isLoading = false;
        state.error = null;
        state.foodMenu = action.payload;
      })
      .addCase(fetchFoodMenuData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const foodMenuData = (state: { userFood: foodDataState }) => state.userFood;

export default foodMenuSlice.reducer;
