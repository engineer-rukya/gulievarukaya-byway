import { createAsyncThunk } from "@reduxjs/toolkit";
import { courseAPI } from "../../shared/api/courseAPI";
import { type Course } from "../../shared/store/types";

export const fetchCourses = createAsyncThunk<Course[]>(
  "courses/fetchCourses",
  async () => {
    const courses = await courseAPI.fetchCourse();
    return courses;
  },
);

export const removeCoursesThink = createAsyncThunk(
  "courses/removeCourses",
  async (_, { dispatch }) => {
    await courseAPI.removeCourse();
    dispatch(fetchCourses());
  },
);

export const restoreCoursesThink = createAsyncThunk(
  "courses/restoreCourses",
  async (_, { dispatch }) => {
    await courseAPI.restoreCourse();
    dispatch(fetchCourses());
  },
);

export const createCourseThink = createAsyncThunk(
  "courses/createCourse",
  async (_, { dispatch }) => {
    await courseAPI.createCourse();
    dispatch(fetchCourses());
  },
);

export const editCourseThink = createAsyncThunk(
  "courses/editCourse",
  async (_, { dispatch }) => {
    await courseAPI.editCourse();
    dispatch(fetchCourses());
  },
);
