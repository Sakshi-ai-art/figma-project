import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// PAGES
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import ThirdPage from "./pages/ThirdPage";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <Router>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* PROGRAMS */}
        <Route path="/programs" element={<Programs />} />

        {/* ALUMNI / THIRD PAGE */}
        <Route path="/alumni" element={<ThirdPage />} />

        {/* ABOUT */}
        <Route path="/about" element={<About />} />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* SIGNUP */}
        <Route path="/signup" element={<Signup />} />

      </Routes>
    </Router>
  );
}

export default App;