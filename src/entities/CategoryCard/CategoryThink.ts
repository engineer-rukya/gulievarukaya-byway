import { createAsyncThunk } from "@reduxjs/toolkit";
import { categoryAPI } from "../../shared/api/сategoryAPI";
import { type Category } from "../../shared/store/types";

export const fetchCategories = createAsyncThunk<
  Category[],
  void,
  { rejectValue: string }
>("categories/fetch", async (_, { rejectWithValue }) => {
  try {
    return await categoryAPI.fetchCategories();
  } catch (error) {
    return rejectWithValue("fetch categories");
  }
});
