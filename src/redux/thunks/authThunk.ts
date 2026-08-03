import { createAsyncThunk } from '@reduxjs/toolkit';
import { loginApi } from '@/services/authApi';

export const loginUser = createAsyncThunk(
  'auth/login',
  async (data, thunkAPI) => {
    try {
      return await loginApi(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);
