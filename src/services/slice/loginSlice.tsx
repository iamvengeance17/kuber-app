import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpPost } from '../../utils/http';

// Define the interface for the login state
interface LoginState {
  isLoading: boolean;
  error: any | null;
  userData: any | null;
}

// Define the initial state
const initialState: LoginState = {
  isLoading: false,
  error: null,
  userData: null,
};

// Create an async thunk for fetching data (login)
export const fetchData = createAsyncThunk(
  'user/fetchData',
  async (payload: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await httpPost('/api/login', payload);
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

// Create a slice for the user state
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
        state.error = action.payload?.data.error;
      });
  },
});

// Export the selector
export const {removeUser} = userSlice.actions
export const selectUser = (state: { user: LoginState }) => state.user;

// Export the reducer
export default userSlice.reducer;
