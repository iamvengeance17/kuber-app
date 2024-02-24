import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpPost } from '../../utils/http';
import apiConstant from '../../utils/constants/apiConstant';


interface LoginState {
  isLoading: boolean;
  error: any | null;
  userData: any | null;
}


const initialState: LoginState = {
  isLoading: false,
  error: null,
  userData: null,
};

export const fetchData = createAsyncThunk(
  'user/fetchData',
  async (payload: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const response:any = await httpPost(apiConstant.LOGIN, payload);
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

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    removeUser:(state)=>{
      state.userData = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.userData = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});


export const {removeUser} = userSlice.actions
export const selectUser = (state: { user: LoginState }) => state.user;

export default userSlice.reducer;
