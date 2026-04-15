import { createSlice } from "@reduxjs/toolkit";
import { fetchCourses } from "./CourseThink";
import { type Course } from "../../shared/store/types";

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
    },
});

export default coursesSlice.reducer;