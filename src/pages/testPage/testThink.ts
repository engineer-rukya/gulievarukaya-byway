import { createAsyncThunk } from "@reduxjs/toolkit";
import { testCourseAPI } from "../../shared/api/testCourseAPI";
import { type TestCourse } from "../../shared/store/types";
import { createRandomCourse } from "./testFakerDate";

export const fetchTestCourses = createAsyncThunk<TestCourse[]>(
  "testCourses/fetch",
  async () => {
    const testCourses = await testCourseAPI.fetchCourses();
    return testCourses;
  },
);

export const createTestThink = createAsyncThunk(
  "test/create",
  async (_, { dispatch }) => {
    const randomCourse = createRandomCourse();
    await testCourseAPI.createTestCourse(randomCourse);
    dispatch(fetchTestCourses());
  },
);

export const removeTestThink = createAsyncThunk(
  "test/remove",
  async (_, { dispatch }) => {
    await testCourseAPI.removeLastCourses();
    dispatch(fetchTestCourses());
  },
);
