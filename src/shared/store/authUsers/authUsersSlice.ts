import { createSlice } from "@reduxjs/toolkit";

const authUsersSlice = createSlice({
  name: "authUsers",
  initialState: {
    currentUser: null,
  },
  reducers: {
    addUser: (state, action) => {
      state.currentUser = action.payload;
    },
    setUser: (state, action) => {
      state.currentUser = action.payload;
    },
  },
});

export const { addUser, setUser } = authUsersSlice.actions;
export const authUsersReducer = authUsersSlice.reducer;
