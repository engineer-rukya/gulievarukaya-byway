import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../widgets/Counter/counterSlice";
import categoriesReducer from "@/entities/CategoryCard/categoriesSlice";
import coursesReducer from "@/entities/CourseCard/coursesSlice";
import instructorsReducer from "@/entities/InstructorCard/instructorsSlice";
import usersReducer from "@/entities/UserCard/usersSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    categories: categoriesReducer,
    courses: coursesReducer,
    instructors: instructorsReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
