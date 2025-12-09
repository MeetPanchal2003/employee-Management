// userListSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { userList } from "../api/userListApi";

const initialState = {
    users: [],
    loading: false,
    error: null,
};

const userListSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUserData: (state, action) => {
            state.users = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(userList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(userList.fulfilled, (state, action) => {
                console.log(action.payload);
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(userList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});
export const { setUserData } = userListSlice.actions;

export default userListSlice.reducer;
