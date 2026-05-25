import "./App.scss";
import React from "react";
import { useEffect } from "react";
import { dateCategories } from "./entities/CategoryCard/model/dateCategories";
import { dateCourses } from "./entities/CourseCard/model/dateCourses";
import { useAppDispatch } from "@/shared/hooks/hooks";
import { fetchCategories } from "./entities/CategoryCard/model/CategoryThunk";
import { fetchCourses } from "./entities/CourseCard/model/CourseThunk";
import { dateUsers } from "./entities/UserCard/model/dateUsers";
import { fetchUsers } from "./entities/UserCard/model/UserThunk";
import { initAuthListener } from "@/shared/store/auth/authThunks";
import { AppRouter } from "./router/AppRouter";


const App: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const run = async () => {
      await dateCourses();
      await dispatch(fetchCourses());
      await dateCategories();
      await dispatch(fetchCategories());
      await dateUsers();
      await dispatch(fetchUsers());
      await dispatch(initAuthListener());
    };
    run();
  }, [dispatch]);

  return (
      <AppRouter />
  );
};

export default App;