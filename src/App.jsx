// App.jsx — Main Application Wrapper - It connects all the different sections (Navbar, Home, About, Skills, Projects, Contact, Footer)
import React from 'react';
import "./App.css";

// Importing all reusable components
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import Contact from './Components/Contact';
import Footer from './Components/Footer';


function App() {
  // Function that opens my Resume PDF in a new browser tab when "Download CV" is clicked
  function handleDownload() {
    window.open('/Resume.pdf', '_blank'); 
  }

  return (
    <div className="App">
      {/* Navbar at the top — receives the handleDownload function as a prop */}
      <Navbar onDownload={handleDownload} />

      {/* Main content area containing all the page sections */}
      <div className="main-container">
        <Home onDownload={handleDownload} />  
        <About />                             
        <Skills />                            
        <Projects />                          
        <Contact />                          
      </div>

      
      <Footer />
    </div>
  );
}

export default App;
