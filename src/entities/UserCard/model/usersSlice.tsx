import { createSlice } from "@reduxjs/toolkit";
import { fetchUsers, createUserThunk, restoreUsersThunk, removeUsersThunk,editUserThunk } from "./UserThunk";
import { type User } from "@/shared/store/types";

interface UsersState {
    data: User[];
    loading: boolean;
    error: string | null;
}

const initialState: UsersState = {
    data: [],
    loading: false,
    error: null
};

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(createUserThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createUserThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(createUserThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(restoreUsersThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(restoreUsersThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(restoreUsersThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(removeUsersThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })  
            .addCase(removeUsersThunk.fulfilled, (state) => {   
                state.loading = false;
            })  
            .addCase(removeUsersThunk.rejected, (state, action) => {    
                state.loading = false;  
                state.error = action.error.message || "Unknown error occurred";
            })
            .addCase(editUserThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })  
            .addCase(editUserThunk.fulfilled, (state) => {  
                state.loading = false;  
            })  
            .addCase(editUserThunk.rejected, (state, action) => {       
                state.loading = false;
                state.error = action.error.message || "Unknown error occurred";
            })
    }
});
export default usersSlice.reducer;