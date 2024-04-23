import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface serviceRequestCard {
  isLoading: boolean;
  error: any | null;
  serviceRequestData: any | null;
}

const initialState: serviceRequestCard = {
  isLoading: false,
  error: null,
  serviceRequestData: null,
};

export const fetchUserServiceRequestData = createAsyncThunk(
  'user/serviceRequestData',
  async (url:any, { rejectWithValue }) => {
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

const serviceRequestSlice = createSlice({
  name: 'userAttendanceHistory',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserServiceRequestData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserServiceRequestData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.serviceRequestData = action.payload;
      })
      .addCase(fetchUserServiceRequestData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const userServiceRequestData = (state: { serviceRequestData: serviceRequestCard }) => state.serviceRequestData;

export default serviceRequestSlice.reducer;
