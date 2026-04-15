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
import { TestPage } from "./pages/testPage/testPage";

const HomePage = React.lazy(() => import('./pages/HomePage'));
const CoursesList = React.lazy(() => import('./pages/Courses/CoursesList'));
const AuthLogin = React.lazy(() => import('./pages/AuthLogin/AuthLogin'));
const AuthRegister = React.lazy(() => import('./pages/AuthRegister/AuthRegister'));
const NotFound = React.lazy(() => import('./pages/NotFound/NotFound'));


const App: React.FC = () => {

  const dispatch = useAppDispatch();
  useEffect(() => {
    const run = async () => {
      const seededCategories = localStorage.getItem("seeded_categories");
      const seededCourses = localStorage.getItem("seeded_courses");
      const seededUsers = localStorage.getItem("seeded_users");
      
      if (!seededCategories) {
        await dateCategories();
        localStorage.setItem("seeded_categories", "true");
      }

      if (!seededCourses) {
        await dateCourses();
        localStorage.setItem("seeded_courses", "true");
      }
      if (!seededUsers) {
        await dateUsers();
        localStorage.setItem("seeded_users", "true");
      }
      await dispatch(fetchCategories());
      await dispatch(fetchCourses());
      await dispatch(fetchUsers());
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
        <Route path="/test" element={<TestPage />} />

      </Routes>
    </Router>
  );
};

export default App;