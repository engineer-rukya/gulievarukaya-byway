import "./App.scss";
import React from "react";
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { dateCategories } from "./entities/CategoryCard/model/dateCategories";
import { dateCourses } from "./entities/CourseCard/model/dateCourses";
import { useAppDispatch } from "@/shared/hooks/hooks";
import { fetchCategories } from "./entities/CategoryCard/model/CategoryThunk";
import { fetchCourses } from "./entities/CourseCard/model/CourseThunk";
import { dateUsers } from "./entities/UserCard/model/dateUsers";
import { fetchUsers } from "./entities/UserCard/model/UserThunk";
import { initAuthListener } from "@/shared/store/auth/authThunks";
import { TestPage } from "@/pages/testPage/ui/testPage";

const HomePage = React.lazy(() => import('./pages/HomePage'));
const CoursesList = React.lazy(() => import('./pages/Courses/CoursesList'));
const AuthLogin = React.lazy(() => import('./pages/AuthLogin/AuthLogin'));
const AuthRegister = React.lazy(() => import('./pages/AuthRegister/AuthRegister'));
const NotFound = React.lazy(() => import('./pages/NotFound/NotFound'));
const ProfilePage = React.lazy(() => import('./pages/Profile/Profile'));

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
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses/list" element={<CoursesList />} />
        <Route path="/auth/register" element={<AuthRegister />} />
        <Route path="/auth/login" element={<AuthLogin />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/test" element={<TestPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </Router>
  );
};

export default App;