import { createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "@/shared";
import type { AppDispatch } from "@/app/store";

type AuthPayload = {
  email: string;
  password: string;
  name?: string;
};

type AuthResult = {
  uid: string;
  email: string | null;
};

export const registerThunk = createAsyncThunk<AuthResult, AuthPayload>(
  "auth/register",
  async ({ email, password }) => {
    const user = await authAPI.register(email, password);

    await authAPI.createUserDoc(user.uid);

    return {
      uid: user.uid,
      email: user.email,
    };
  },
);

export const loginThunk = createAsyncThunk<AuthResult, AuthPayload>(
  "auth/login",
  async ({ email, password }) => {
    const user = await authAPI.login(email, password);

    return {
      uid: user.uid,
      email: user.email,
    };
  },
);

export const logoutThunk = createAsyncThunk<void>("auth/logout", async () => {
  await authAPI.logout();
});

export const initAuthListener = () => (dispatch: AppDispatch) => {
  authAPI.subscribeAuth(async (user) => {
    if (user) {
      dispatch({
        type: "auth/setUser",
        payload: { uid: user.uid, email: user.email },
      });

      const userData = await authAPI.getUserData(user.uid);

      dispatch({
        type: "users/setUser",
        payload: userData,
      });
    } else {
      dispatch({ type: "auth/clearUser" });
    }
  });
};
