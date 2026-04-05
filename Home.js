import React from "react";
import "./Home.css";
import heroImg from "../assets/hero.png";
import image2 from "../assets/image2.png";

import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">INTERVIEW PREP EDU</div>

        <div className="menu">
          <Link to="/">Home</Link>
          <Link to="/programs">Programs</Link>
          <Link to="/about">About Us</Link>
          <Link to="/alumni">Alumni</Link>
        </div>

        {/* AUTH BUTTONS */}
        <div className="auth-buttons">
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => navigate("/signup")}
          >
            Signup
          </button>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="hero">

        {/* LEFT TEXT */}
        <div className="left">
          <h1>
            Upskill for the Future <br />
            with <span>Industry-Ready</span> Courses
          </h1>

          <p>
            Learn Data Science, AI and Development with expert mentors.
            Build real projects and become job-ready.
          </p>

          <div className="buttons">
            <button className="apply">Apply Now</button>
            <button className="download">Download Syllabus</button>
          </div>
        </div>

        {/* RIGHT IMAGES */}
        <div className="right">
          <img src={heroImg} alt="hero" className="img" />
          <img src={image2} alt="extra" className="img" />
        </div>

      </div>

      {/* STATS */}
      <div className="stats">
        <div>80+ <br />Courses</div>
        <div>40K+ <br />Learners</div>
        <div>30K+ <br />Completed</div>
        <div>65+ <br />Mentors</div>
      </div>

    </div>
  );
}

export default Home;