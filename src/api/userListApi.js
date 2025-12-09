
// userThunk.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const apiUrl = 'https://dummyjson.com/';
const limit = 20

// userThunk.js
export const userList = createAsyncThunk(
    "users/userList",
    async (_, thunkAPI) => {
        try {
            const res = await axios.get(`${apiUrl}users?limit=${limit}`);
            console.log(res.data.users);
            return res.data.users;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || "Something went wrong");
        }
    }
);

