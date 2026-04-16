import "./App.scss";
import React from "react";
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { dateCategories } from "./entities/CategoryCard/dateCategories";
import { dateCourses } from "./entities/CourseCard/dateCourses";
import { useAppDispatch } from "@/shared/hooks/hooks";
import { fetchCategories } from "./entities/CategoryCard/CategoryThink";
import { fetchCourses } from "./entities/CourseCard/CourseThink";
import { dateUsers } from "./entities/UserCard/dateUsers";
import { fetchUsers } from "./entities/UserCard/UserThink";

const HomePage = React.lazy(() => import('./pages/HomePage'));
const CoursesList = React.lazy(() => import('./pages/Courses/CoursesList'));
const AuthLogin = React.lazy(() => import('./pages/AuthLogin/AuthLogin'));
const AuthRegister = React.lazy(() => import('./pages/AuthRegister/AuthRegister'));
const NotFound = React.lazy(() => import('./pages/NotFound/NotFound'));

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const run = async () => {
      console.log("APP START");
      await dateCourses();
      console.log("SEED DONE");
      await dispatch(fetchCourses());
      console.log("FETCH DONE");
      await dateCategories();
      console.log("SEED DONE");
      await dispatch(fetchCategories());
      console.log("FETCH DONE");
      await dateUsers();
      console.log("SEED DONE");
      await dispatch(fetchUsers());
      console.log("FETCH DONE");
    };
    run();
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses/list" element={<CoursesList />} />
        <Route path="/auth/register" element={<AuthRegister />} />
        <Route path="/auth/login" element={<AuthLogin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;