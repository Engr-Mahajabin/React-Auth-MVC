import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 🛠️ সমাধান: localStorage থেকে data আনার সময় চেক করুন
const userFromStorage = localStorage.getItem("user");
const user = userFromStorage ? JSON.parse(userFromStorage) : null;

// Login Action
export const login = createAsyncThunk(
  "auth/login",
  async (userData, thunkAPI) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        userData,
      );
      if (response.data) {
        localStorage.setItem("user", JSON.stringify(response.data));
      }
      return response.data;
    } catch (error) {
      // 🛠️ এরর মেসেজ হ্যান্ডলিং নিরাপদ করুন
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: user, // 🛠️ আপডেট করা হয়েছে
    isLoading: false,
    isError: false,
    message: "",
  },
  reducers: {
    logout: (state) => {
      localStorage.removeItem("user");
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
