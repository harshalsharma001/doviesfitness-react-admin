import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  userInfo: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userLogoutClear: (state) => {
      state.isAuthenticated = false;
      state.userInfo = null;
    },
    handlelogin: (state, action) => {
      state.isAuthenticated = true;
      state.userInfo = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { userLogoutClear, handlelogin } = authSlice.actions;
export default authSlice.reducer;
