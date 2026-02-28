import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.scss";
import HomePage from "./pages/HomePage";
import LayoutApp from "./pages/layoutComponentsPage/layoutComponents";

const App: React.FC = () => {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/layout" element={<LayoutApp />} />
        </Routes>
    </Router>
  );
};

export default App;