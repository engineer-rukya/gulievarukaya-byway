import { createAsyncThunk } from "@reduxjs/toolkit";
import { userAPI } from "../../shared/api/userAPI";
import { type User } from "../../shared/store/types";

export const fetchUsers = createAsyncThunk<User[]>(
  "users/fetchUsers",
  async () => {
    const users = await userAPI.fetchUsers();
    return users;
  },
);

export const removeUsersThink = createAsyncThunk(
  "users/removeUsers",
  async (_, { dispatch }) => {
    await userAPI.removeUser();
    dispatch(fetchUsers());
  },
);

export const restoreUsersThink = createAsyncThunk(
  "users/restoreUsers",
  async (_, { dispatch }) => {
    await userAPI.restoreUser();
    dispatch(fetchUsers());
  },
);

export const createUserThink = createAsyncThunk(
  "users/createUser",
  async (_, { dispatch }) => {
    await userAPI.createUser();
    dispatch(fetchUsers());
  },
);

export const editUserThink = createAsyncThunk(
  "users/editUser",
  async (_, { dispatch }) => {
    await userAPI.editUser();
    dispatch(fetchUsers());
  },
);
