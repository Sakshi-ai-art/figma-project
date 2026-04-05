import React from "react";
import "./About.css";

// images (add these)
import person1 from "../assets/person1.jpg";
import person2 from "../assets/person2.jpg";
import person3 from "../assets/person3.jpg";
import placementImg from "../assets/placement.jpg";

function About() {
  return (
    <div className="about">

      {/* TESTIMONIALS */}
      <h2 className="heading">What People Say About InterviewPrep Edu</h2>

      <div className="testimonials">
        <div className="card">
          <img src={person1} alt="" />
          <h4>Your Name</h4>
          <p>⭐⭐⭐⭐⭐</p>
          <p>Great platform for learning and placement preparation.</p>
        </div>

        <div className="card">
          <img src={person2} alt="" />
          <h4>Your Name</h4>
          <p>⭐⭐⭐⭐⭐</p>
          <p>Mentors are very helpful and courses are practical.</p>
        </div>

        <div className="card">
          <img src={person3} alt="" />
          <h4>Your Name</h4>
          <p>⭐⭐⭐⭐⭐</p>
          <p>Helped me land my first job. Highly recommended!</p>
        </div>
      </div>

      {/* PLACEMENT SECTION */}
      <div className="placement">
        <div className="left">
          <h2>Our Placement Support Features We Build for You</h2>
          <p>
            We provide full career support including mentorship, resume building
            and interview preparation.
          </p>

          <div className="points">
            <p>✔ Career Mentorship 1:1</p>
            <p>✔ Mock Interviews</p>
            <p>✔ Resume & Portfolio Review</p>
          </div>
        </div>

        <div className="right">
          <img src={placementImg} alt="placement" />
        </div>
      </div>

      {/* FAQ */}
      <div className="faq">
        <div className="faq-left">
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to common questions about our courses and support.
          </p>
        </div>

        <div className="faq-right">
          <p>How does InterviewPrep Edu help? +</p>
          <p>Do I get placement support? +</p>
          <p>Can I learn at my pace? +</p>
          <p>Are mentors industry professionals? +</p>
          <p>Do you provide certification? +</p>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <div>
          <h3>INTERVIEW</h3>
          <p>Helping students become job-ready with industry skills.</p>
        </div>

        <div>
          <h4>Who we are</h4>
          <p>About</p>
          <p>Programs</p>
          <p>Alumni</p>
        </div>

        <div>
          <h4>Contact Us</h4>
          <p>Email: support@email.com</p>
          <p>Phone: +91 9876543210</p>
        </div>
      </div>

    </div>
  );
}

export default About;