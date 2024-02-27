import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet } from '../../utils/http';

interface departmentList {
  isLoading: boolean;
  error: any | null;
  departmentListData: any | null;
}

const initialState: departmentList = {
  isLoading: false,
  error: null,
  departmentListData: null,
};

export const fetchDepartment = createAsyncThunk(
  'user/department',
  async (url:any, { rejectWithValue }) => {
    try {
      const response : any  = await httpGet(url);
      console.log("welcone");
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

const departmentSlice = createSlice({
  name: 'userDepartment',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDepartment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDepartment.fulfilled, (state, action) => {
        console.log("action");
        state.isLoading = false;
        state.error = null;
        state.departmentListData = action.payload;
      })
      .addCase(fetchDepartment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const userDepartment = (state: { department: departmentList }) => state.department;

export default departmentSlice.reducer;
