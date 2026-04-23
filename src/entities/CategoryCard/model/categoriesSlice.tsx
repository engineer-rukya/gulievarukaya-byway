import { createSlice } from "@reduxjs/toolkit";
import { fetchCategories, createCategoryThink, restoreCategoriesThink, removeCategoriesThink, editCategoryThink } from "./CategoryThunk";
import { type Category } from "@/shared/store/types";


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
            .addCase(fetchCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(createCategoryThink.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createCategoryThink.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(createCategoryThink.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(restoreCategoriesThink.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(restoreCategoriesThink.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(restoreCategoriesThink.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(removeCategoriesThink.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeCategoriesThink.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(removeCategoriesThink.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(editCategoryThink.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(editCategoryThink.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(editCategoryThink.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
    },
});

export default categoriesSlice.reducer;