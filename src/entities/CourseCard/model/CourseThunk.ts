import { createAsyncThunk } from "@reduxjs/toolkit";
import { courseAPI } from "@/shared/api/courseAPI";
import { type Course } from "@/shared/store/types";

export const fetchCourses = createAsyncThunk<Course[]>(
  "courses/fetchCourses",
  async () => {
    const courses = await courseAPI.fetchCourse();
    return courses;
  },
);

export const removeCoursesThunk = createAsyncThunk(
  "courses/removeCourses",
  async (_, { dispatch }) => {
    await courseAPI.removeCourse();
    dispatch(fetchCourses());
  },
);

export const restoreCoursesThunk = createAsyncThunk(
  "courses/restoreCourses",
  async (_, { dispatch }) => {
    await courseAPI.restoreCourse();
    dispatch(fetchCourses());
  },
);

export const createCourseThunk = createAsyncThunk(
  "courses/createCourse",
  async (_, { dispatch }) => {
    await courseAPI.createCourse();
    dispatch(fetchCourses());
  },
);

export const editCourseThunk = createAsyncThunk(
  "courses/editCourse",
  async (_, { dispatch }) => {
    await courseAPI.editCourse();
    dispatch(fetchCourses());
  },
);
