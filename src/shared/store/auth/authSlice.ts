import { createSlice } from "@reduxjs/toolkit";
import { registerThunk, loginThunk, logoutThunk } from "./authThunks";
interface AuthState {
  user: null | {
    uid: string;
    email: string | null;
    avatarUrl?: string;
  };
  isAuth: boolean;
  loading: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuth: false,
  loading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuth = true;
    },
    clearUser: (state) => {
      state.user = null;
      state.isAuth = false;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(registerThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuth = true;
      })

      .addCase(loginThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuth = true;
      })

      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.isAuth = false;
      });
  },
});
export const authReducer = authSlice.reducer;
