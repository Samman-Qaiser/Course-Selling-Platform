import { createSlice } from "@reduxjs/toolkit";

// ✅ Load from localStorage
const userFromStorage = localStorage.getItem('user')
  ? JSON.parse(localStorage.getItem('user'))
  : null;

const initialState = {
  isLogin: localStorage.getItem('isLogin') === 'true',
  user: userFromStorage,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.isLogin = true;
      state.user = action.payload;
    },
    userLoggedIn: (state, action) => {
      state.user = action.payload;
      state.isLogin = true;
    },
    userLoggedOut: (state) => {
      state.user = null;
      state.isLogin = false;
      localStorage.removeItem('user');
      localStorage.removeItem('isLogin');
    },
  },
});

export const { setUser, userLoggedIn, userLoggedOut } = authSlice.actions;
export default authSlice.reducer;
