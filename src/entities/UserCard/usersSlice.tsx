import { createSlice } from "@reduxjs/toolkit";
import { mockUserInstructors } from "@/shared";

const initialState = mockUserInstructors

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {}
})

export default usersSlice.reducer