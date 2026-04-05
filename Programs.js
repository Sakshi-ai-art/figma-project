import React from "react";
import "./Programs.css";

import dataImg from "../assets/data.jpg";
import codingImg from "../assets/coding.jpg";
import aiImg from "../assets/ai.jpg";
import cyberImg from "../assets/cyber.jpg";
import cloudImg from "../assets/cloud.jpg";
import uiuxImg from "../assets/uiux.jpg";

import cert1 from "../assets/certificate1.jpg";
import cert2 from "../assets/certificate2.jpg";

function Programs() {
  return (
    <div className="programs">

      <h2 className="heading">Our Programs</h2>

      <p className="subtext">
        Learning paths for every goal — whether you are a student, professional or lifelong learner, we have got the right course for you.
      </p>

      {/* COURSES */}
      <div className="program-list">

        <div className="program">
          <img src={dataImg} alt="" />
          <h3>Data Science & ML</h3>
          <p>Learn Python, ML, AI with real projects</p>
          <button>Know More</button>
        </div>

        <div className="program">
          <img src={codingImg} alt="" />
          <h3>Full Stack Development</h3>
          <p>Frontend + Backend with React & Node</p>
          <button>Know More</button>
        </div>

        <div className="program">
          <img src={aiImg} alt="" />
          <h3>AI & Deep Learning</h3>
          <p>Master neural networks & AI systems</p>
          <button>Know More</button>
        </div>

        <div className="program">
          <img src={cyberImg} alt="" />
          <h3>Cyber Security</h3>
          <p>Learn ethical hacking & security</p>
          <button>Know More</button>
        </div>

        <div className="program">
          <img src={cloudImg} alt="" />
          <h3>Cloud Computing</h3>
          <p>AWS, Azure & DevOps basics</p>
          <button>Know More</button>
        </div>

        <div className="program">
          <img src={uiuxImg} alt="" />
          <h3>UI/UX Design</h3>
          <p>Design modern user experiences</p>
          <button>Know More</button>
        </div>

      </div>

      {/* CERTIFICATES */}
      <div className="certificates">
        <h2 className="heading">Our Certificates</h2>

        <p className="cert-text">
          Why learners trust our platform — we simplify education with innovation, quality and results.
        </p>

        <img src={cert1} alt="" />
        <img src={cert2} alt="" />
      </div>

    </div>
  );
}

export default Programs;