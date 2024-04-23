import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface  requestList {
  isRequestLoading: boolean;
  err: any | null;
  requestList: any | null;
}

const initialState: requestList = {
    isRequestLoading: false,
    err: null,
  requestList: null,
};

export const fetchRequest = createAsyncThunk(
  'user/department',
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

const requestSlice = createSlice({
  name: 'userRequest',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRequest.pending, (state) => {
        state.isRequestLoading = true;
        state.err = null;
      })
      .addCase(fetchRequest.fulfilled, (state, action) => {
        state.isRequestLoading = false;
        state.err = null;
        state.requestList = action.payload;
      })
      .addCase(fetchRequest.rejected, (state, action) => {
        state.isRequestLoading = false;
        state.err = action.payload
      });
  },
});


export const userRequest = (state: { request: requestList }) => state.request;

export default requestSlice.reducer;
