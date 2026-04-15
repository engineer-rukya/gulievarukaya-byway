import { createAsyncThunk } from "@reduxjs/toolkit";
import { userAPI } from "../../shared/api/userAPI";
import { type User } from "../../shared/store/types";

export const fetchUsers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>("users/fetch", async (_, { rejectWithValue }) => {
  try {
    return await userAPI.fetchUsers();
  } catch (error) {
    return rejectWithValue("fetch users");
  }
});
