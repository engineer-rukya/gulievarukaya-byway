import { createAsyncThunk } from "@reduxjs/toolkit";
import { userAPI } from "@/shared/api/userAPI";
import { type User } from "@/shared/store/types";

export const fetchUsers = createAsyncThunk<User[]>(
  "users/fetchUsers",
  async () => {
    const users = await userAPI.fetchUsers();
    return users;
  },
);

export const removeUsersThunk = createAsyncThunk(
  "users/removeUsers",
  async (_, { dispatch }) => {
    await userAPI.removeUser();
    dispatch(fetchUsers());
  },
);

export const restoreUsersThunk = createAsyncThunk(
  "users/restoreUsers",
  async (_, { dispatch }) => {
    await userAPI.restoreUser();
    dispatch(fetchUsers());
  },
);

export const createUserThunk = createAsyncThunk(
  "users/createUser",
  async (uid: string, { dispatch }) => {
    await userAPI.createUser(uid);
    dispatch(fetchUsers());
  },
);

export const editUserThunk = createAsyncThunk(
  "users/editUser",
  async (_, { dispatch }) => {
    await userAPI.editUser();
    dispatch(fetchUsers());
  },
);
