import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface drsEmployeeDataCard {
  isLoading: boolean;
  error: any | null;
  drsEmployeeData: any | null;
}

const initialState: drsEmployeeDataCard = {
  isLoading: false,
  error: null,
  drsEmployeeData: null,
};

export const fetchDRSEmployeeData = createAsyncThunk(
  'user/drsData',
  async (url: string,{ rejectWithValue }) => {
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



const employeeRequestSlice = createSlice({
  name: 'drsEmpData',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDRSEmployeeData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDRSEmployeeData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
          state.drsEmployeeData = action.payload;
      })
      .addCase(fetchDRSEmployeeData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});



export const dRSEmployeeData = (state: { drsEmployeeData: drsEmployeeDataCard }) => state.drsEmployeeData;

export default employeeRequestSlice.reducer;
