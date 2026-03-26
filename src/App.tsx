import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.scss";
import HomePage from "./pages/HomePage";
import CoursesList  from "./widgets/Courses/CoursesList";
import { NotFound } from "@/widgets";
import { AuthRgister } from "@/widgets";
import { AuthLogin } from "@/widgets";


const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/courses/list" element={<CoursesList />} />
        <Route path="/auth/register" element={<AuthRgister />} />
        <Route path="/auth/login" element={<AuthLogin />} />
      </Routes>
    </Router>
  );
};

export default App;