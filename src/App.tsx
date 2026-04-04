import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.scss";
const HomePage = React.lazy(() => import('./pages/HomePage'));
const CoursesList = React.lazy(() => import('./pages/Courses/CoursesList'));
const AuthLogin = React.lazy(() => import('./pages/AuthLogin/AuthLogin'));
const AuthRegister = React.lazy(() => import('./pages/AuthRegister/AuthRegister'));
const NotFound = React.lazy(() => import('./pages/NotFound/NotFound'));

const App: React.FC = () => {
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