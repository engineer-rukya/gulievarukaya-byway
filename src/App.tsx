import "./App.scss";
import React from "react";
import { useEffect } from "react";
import { dateCategories, dateCourses, fetchCourses, dateUsers, fetchUsers, fetchCategories } from "@/entities";
import { useAppDispatch, initAuthListener } from "@/shared";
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