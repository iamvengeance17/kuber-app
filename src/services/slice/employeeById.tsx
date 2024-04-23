import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface employeeDataCard {
  isLoading: boolean;
  error: any | null;
  employeeData: any | null;
}

const initialState: employeeDataCard = {
  isLoading: false,
  error: null,
  employeeData: null,
};

export const fetchUserEmployeeData = createAsyncThunk(
  'user/employeeData',
  async (id:any, { rejectWithValue }) => {
    try {
      const response : any  = await httpGet(`users/basic-info?userId=${id}&isGlobal=true`);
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
  name: 'empData',
  initialState,
  reducers: {
    removeEmployee:(state)=>{
      state.employeeData = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserEmployeeData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserEmployeeData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
          state.employeeData = action.payload;
      })
      .addCase(fetchUserEmployeeData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const {removeEmployee} = employeeRequestSlice.actions

export const userEmployeeData = (state: { employeeData: employeeDataCard }) => state.employeeData;

export default employeeRequestSlice.reducer;
