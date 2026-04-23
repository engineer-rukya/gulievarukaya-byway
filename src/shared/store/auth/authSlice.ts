import { createSlice } from "@reduxjs/toolkit";
interface AuthState {
  user: null | {
    uid: string;
    email: string | null;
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
});

export const authReducer = authSlice.reducer;
