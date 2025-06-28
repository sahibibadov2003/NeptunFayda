import { combineReducers, configureStore } from "@reduxjs/toolkit";
import homeReducer from "./reducers/homeSlice";
import authReducer from "./reducers/authSlice";

const rootReducer = combineReducers({ home: homeReducer, auth: authReducer });

export const store = configureStore({
  reducer: rootReducer,
});
