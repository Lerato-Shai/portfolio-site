
// Displays copyright and social media icons for branding

import React from "react";
import "../App.css";
import linkedin from "../assets/linkedin.png";
import github from "../assets/github.png";
import instagram from "../assets/instagram.png";

function Footer() {
  return (
    <footer className="footer">
      {/* © copyright */}
      <p>&copy; {new Date().getFullYear()} Letlantheng Lerato Shai. All rights reserved.</p>


      {/* Social icons displayed for recognition (non-clickable) */}
      <div className="social-icons">
        <img src={linkedin} alt="LinkedIn" />
        <img src={github} alt="GitHub" />
        <img src={instagram} alt="Instagram" />
      </div>
    </footer>
  );
}

export default Footer;
