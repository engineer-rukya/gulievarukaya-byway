import { createSlice } from "@reduxjs/toolkit";
import { fetchCourses, restoreCoursesThunk, createCourseThunk, removeCoursesThunk, editCourseThunk } from "./CourseThunk";
import { type Course } from "../../../shared/store/types";

interface CoursesState {
    data: Course[];
    loading: boolean;
    error: string | null;
}

const initialState: CoursesState = {
    data: [],
    loading: false,
    error: null,
};

const coursesSlice = createSlice({
    name: "courses",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCourses.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCourses.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchCourses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(createCourseThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createCourseThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(createCourseThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(restoreCoursesThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(restoreCoursesThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(restoreCoursesThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(removeCoursesThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeCoursesThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(removeCoursesThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(editCourseThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(editCourseThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(editCourseThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })

    },

});

export default coursesSlice.reducer;