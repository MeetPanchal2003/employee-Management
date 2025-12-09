import { combineReducers } from "redux";
import userListSlice from "../slices/userListSlice";

const rootReducer = combineReducers({
    user: userListSlice,
});

export default rootReducer;
