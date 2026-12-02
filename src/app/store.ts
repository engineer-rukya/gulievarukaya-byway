import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../widgets/Counter/counterSlice";
import categoriesReducer from "@/entities/CategoryCard/model/categoriesSlice";
import coursesReducer from "@/entities/CourseCard/model/coursesSlice";
import usersReducer from "@/entities/UserCard/model/usersSlice";
import { authReducer } from "@/shared/store/auth/authSlice";
import { authUsersReducer } from "@/shared/store/authUsers/authUsersSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    categories: categoriesReducer,
    courses: coursesReducer,
    users: usersReducer,
    auth: authReducer,
    authUsers: authUsersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
