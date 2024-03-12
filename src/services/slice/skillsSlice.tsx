import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { httpGet, httpPost } from '../../utils/http';

interface SkillState {
  isLoading: boolean;
  error: any | null;
  skill: any | null;
}

const initialState: SkillState = {
  isLoading: false,
  error: null,
  skill: null,
};

export const getSkill = createAsyncThunk(
  'user/skill',
  async ( url:string,{ rejectWithValue }) => {
    try {
      const response:any = await httpGet(url);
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

const skillSlice = createSlice({
  name: 'skill',
  initialState,
  reducers: {
    showData:(state)=>{
      state.skill = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSkill.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSkill.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.skill = action.payload;
      })
      .addCase(getSkill.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
      });
  },
});

export const {showData} = skillSlice.actions
export const skillData = (state: { skillData: SkillState }) => state.skillData;

export default skillSlice.reducer;
