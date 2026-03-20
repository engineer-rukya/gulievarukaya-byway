import { createSlice } from "@reduxjs/toolkit";
import { mockCourses } from "@/shared";

const initialState = mockCourses

const coursesSlice = createSlice({
    name: 'courses',
    initialState,
    reducers: {}
})

export default coursesSlice.reducer