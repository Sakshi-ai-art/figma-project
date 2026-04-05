import React from "react";
import "./ThirdPage.css";

// ✅ Mentor Images
import mentor1 from "../assets/mentor1.jpg";
import mentor2 from "../assets/mentor2.jpg";
import mentor3 from "../assets/mentor3.jpg";
import mentor4 from "../assets/mentor4.jpg";

// ✅ Student Images
import student1 from "../assets/student1.jpg";
import student2 from "../assets/student2.jpg";
import student3 from "../assets/student3.jpg";
import student4 from "../assets/student4.jpg";

// ✅ Company Logos
import google from "../assets/google.png";
import amazon from "../assets/amazon.png";
import microsoft from "../assets/microsoft.png";
import infosys from "../assets/infosys.png";
import tcs from "../assets/tcs.png";
import wipro from "../assets/wipro.png";
import ibm from "../assets/ibm.png";
import oracle from "../assets/oracle.png";
import accenture from "../assets/accenture.png";

function ThirdPage() {
  return (
    <div className="third">

      {/* WHY TRUST */}
      <h2 className="heading">Why Learners Trust Our Platform</h2>

      <div className="features">
        <div className="feature">✔ We simplify education with innovation, quality and results</div>
        <div className="feature">✔ Industry Mentors</div>
        <div className="feature">✔ Real Projects</div>
        <div className="feature">✔ Career Support</div>
        <div className="feature">✔ Job Assistance</div>
        <div className="feature">✔ Certification</div>
      </div>

      {/* ENROLL BANNER */}
      <div className="banner">
        <h2>ENROLL TODAY</h2>
        <p>Save up to 30%</p>
      </div>

      {/* MENTORS */}
      <h2 className="heading">Our Instructors & Mentors</h2>

      <div className="mentors">
        <div className="mentor">
          <img src={mentor1} alt="mentor1" />
          <p>Senior Developer</p>
        </div>

        <div className="mentor">
          <img src={mentor2} alt="mentor2" />
          <p>AI Expert</p>
        </div>

        <div className="mentor">
          <img src={mentor3} alt="mentor3" />
          <p>Cloud Engineer</p>
        </div>

        <div className="mentor">
          <img src={mentor4} alt="mentor4" />
          <p>Data Scientist</p>
        </div>
      </div>

      {/* COMPANIES */}
      <h2 className="heading">Launching Careers at Top Companies</h2>

      <div className="companies">
        <img src={google} alt="google" />
        <img src={amazon} alt="amazon" />
        <img src={microsoft} alt="microsoft" />
        <img src={infosys} alt="infosys" />
        <img src={tcs} alt="tcs" />
        <img src={wipro} alt="wipro" />
        <img src={ibm} alt="ibm" />
        <img src={oracle} alt="oracle" />
        <img src={accenture} alt="accenture" />
      </div>

      {/* STUDENTS */}
      <h2 className="heading">What Our Students Say</h2>

      <div className="students">
        <div className="student">
          <img src={student1} alt="student1" />
          <p>Great learning experience!</p>
        </div>

        <div className="student">
          <img src={student2} alt="student2" />
          <p>Helped me get placed.</p>
        </div>

        <div className="student">
          <img src={student3} alt="student3" />
          <p>Very good mentors.</p>
        </div>

        <div className="student">
          <img src={student4} alt="student4" />
          <p>Highly recommended.</p>
        </div>
      </div>

    </div>
  );
}

export default ThirdPage;