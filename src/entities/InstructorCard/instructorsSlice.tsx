import { createSlice } from "@reduxjs/toolkit";
import { mockBecomeInstructor } from "@/shared";

const initialState = mockBecomeInstructor

const instructorsSlice = createSlice({
    name: 'instructor',
    initialState,
    reducers: {}
})

export default instructorsSlice.reducer