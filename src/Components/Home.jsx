// Displays my name, title, and a "Download CV" button

import React from 'react';
import "../App.css";

function Home({ onDownload }) {
  return (
    <section id="home" className="home container">
      <div>
        {/* Greeting and introduction */}
        <h2 className="intro-text">Hello, I am</h2>
        <h1 className="main-name">Letlantheng Lerato Shai</h1>
        <h2 className="subtitle">
          IT Student at Belgium Campus! <br /> Aspiring Full-Stack Developer
        </h2>

        {/* The Download CV button triggers the function passed from App.jsx */}
        <button className="cta" onClick={onDownload}>Download CV</button>
      </div>
    </section>
  );
}

export default Home;
