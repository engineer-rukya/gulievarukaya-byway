import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.scss";
import HomePage from "./pages/HomePage";
import NotFound from "./widgets/NotFound/NotFound";
import CoursesList from "./widgets/courses/courses-list"

const App: React.FC = () => {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/courses-list" element={<CoursesList />} />
        </Routes>
    </Router>
  );
};

export default App;