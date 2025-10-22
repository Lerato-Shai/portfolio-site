// Provides links to scroll to each section of the portfolio


import React from "react";
import "../App.css";

function Navbar({ onDownload }) {
  return (
    <header className="header">
      {/* Left side: my name as logo */}
      <h1 className="logo">Letlantheng Lerato Shai</h1>

      {/* Right side: navigation links and CV download button */}
      <div className="nav-right">
        <ul className="nav-links">
          {/* Each link scrolls smoothly to the section */}
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Reusable CV button */}
        <button className="btn download-btn" onClick={onDownload}>
          Download CV
        </button>
      </div>
    </header>
  );
}

export default Navbar;
