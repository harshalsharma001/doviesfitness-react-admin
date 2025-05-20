import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  authToken: "",
  userInfo: null,
  isLoading: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userLogoutClear: (state) => {
      state.isAuthenticated = false;
      state.authToken = "";
      state.userInfo = null;
    },
    handlelogin: (state, action) => {
      state.isAuthenticated = true;
      state.authToken = action.payload.auth_token;
      state.userInfo = action.payload;
    },
    handleLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { userLogoutClear, handlelogin, handleLoading } =
  authSlice.actions;
export default authSlice.reducer;
