// Displays my profile image, description, and education background

import React from "react";
import "../App.css";
import profileImage from "../assets/pp-Image.jpg"; // Importing profile photo

function About() {
  return (
    <section id="about" className="about">
      <h2>About</h2>

      <div className="about-container">
        {/* Left side: My profile image */}
        <div className="about-left">
          <img src={profileImage} alt="Profile" />
        </div>

        {/* Right side: Personal description and education info */}
        <div className="about-right">
          <p className="about-text">
            I am a Belgium Campus student passionate about technology, creativity, 
            and problem-solving. I enjoy building modern, user-friendly websites 
            and applications, focusing on front-end development with React while 
            expanding my skills in C# and SQL. My goal is to become a full-stack 
            developer who creates meaningful digital solutions through continuous 
            learning and innovation.
          </p>

          {/* Education details */}
          <div className="education">
            <h3>Education</h3>
            <ul>
              <li>
                <strong>Diploma in Information Technology – Belgium Campus</strong><br />
                2023 – Ongoing
              </li>
              <li>
                <strong>National Senior Certificate (Grade 12)</strong><br />
                2014
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
