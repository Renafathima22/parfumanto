import { createSlice } from "@reduxjs/toolkit";

const load = () => {
  try {
    const admin = JSON.parse(sessionStorage.getItem("parfumanto_admin"));
    if (admin?.role === "admin") {
      localStorage.setItem("parfumanto_user", JSON.stringify(admin));
      sessionStorage.removeItem("parfumanto_admin");
      return admin;
    }
  } catch {
    // Continue with the customer session if legacy admin storage is unavailable.
  }

  try {
    const user = JSON.parse(localStorage.getItem("parfumanto_user"));
    return user ? { ...user, role: user.role || "user" } : null;
  } catch {
    return null;
  }
};
const user = load();

const authSlice = createSlice({
  name: "auth",
  initialState: { user, isAuthenticated: !!user },
  reducers: {
    login(state, { payload }) {
      state.user = { ...payload, role: payload.role || "user" };
      state.isAuthenticated = true;
    },
    logout(state) { state.user = null; state.isAuthenticated = false; },
    updateUserInfo(state, { payload }) { state.user = { ...state.user, ...payload }; },
  },
});

export const { login, logout, updateUserInfo } = authSlice.actions;
export default authSlice.reducer;
