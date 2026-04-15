import { createSlice } from "@reduxjs/toolkit";
import { fetchCategories } from "./CategoryThink";
import { type Category } from "../../shared/store/types";


interface CategoriesState {
    data: Category[];
    loading: boolean;
    error: string | null;
}

const initialState: CategoriesState = {
    data: [],
    loading: false,
    error: null,
};

const categoriesSlice = createSlice({
    name: "categories",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
    },
});

export default categoriesSlice.reducer;