
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../services/api";

const API = `${BASE_URL}/users`;

export const changePassword = createAsyncThunk(
  "password/changePassword",
  async (
    { userId, currentPassword, newPassword },
    { rejectWithValue }
  ) => {
    try {
      // Get the user from JSON Server
      const response = await axios.get(`${API}/${userId}`);

      const user = response.data;

      // Verify current password
      if (String(user.password) !== String(currentPassword)) {
        return rejectWithValue("Current password is incorrect.");
      }

      // Update password
      const updatedResponse = await axios.patch(
        `${API}/${userId}`,
        { password: newPassword }
      );

      return updatedResponse.data;
    } catch (error) {
      console.error("Password API error:", error);

      if (error.code === "ERR_NETWORK") {
        return rejectWithValue(
          "JSON Server is not running. Please start your server."
        );
      }

      if (error.response?.status === 404) {
        return rejectWithValue(
          "User not found. Please login again."
        );
      }

      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Password update failed."
      );
    }
  }
);

const passwordSlice = createSlice({
  name: "password",

  initialState: {
    loading: false,
    error: null,
    success: false,
  },

  reducers: {
    resetPasswordStatus: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
        state.success = true;
      })

      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Password update failed.";
        state.success = false;
      });
  },
});

export const { resetPasswordStatus } = passwordSlice.actions;

export default passwordSlice.reducer;
