import { createAsyncThunk } from "@reduxjs/toolkit";
import { courseAPI } from "../../shared/api/courseAPI";
import { type Course } from "../../shared/store/types";

export const fetchCourses= createAsyncThunk<
  Course[],
  void,
  { rejectValue: string }
>("courses/fetch", async (_, { rejectWithValue }) => {
  try {
    return await courseAPI.fetchCourses();
  } catch (error) {
    return rejectWithValue("fetch courses");
  }
});
