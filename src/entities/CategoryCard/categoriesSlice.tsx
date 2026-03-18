import { createSlice } from "@reduxjs/toolkit";
import { mockCatgory } from "@/shared";

const initialState = mockCatgory

const categoriesSlice = createSlice({
    name: 'categories',
    initialState,
    reducers:{}
})

export default categoriesSlice.reducer