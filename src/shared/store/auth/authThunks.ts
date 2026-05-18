import { createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "@/shared/api/authAPI";

export const registerThunk = createAsyncThunk(
  "auth/register",
  async ({ email, password }: any) => {
    const user = await authAPI.register(email, password);

    await authAPI.createUserDoc(user.uid);

    return { uid: user.uid, email: user.email };
  },
);

export const loginThunk = createAsyncThunk(
  "auth/login",
  async ({ email, password }: any) => {
    const user = await authAPI.login(email, password);

    return { uid: user.uid, email: user.email };
  },
);

export const logoutThunk = createAsyncThunk("auth/logout", async () => {
  await authAPI.logout();
});

export const initAuthListener = () => (dispatch: any) => {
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
