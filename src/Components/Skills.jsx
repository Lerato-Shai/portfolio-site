// Displays a grid of skills with icons

import React from 'react';
import '../App.css';

// Import skill icons
import htmlIcon from '../assets/html-icon.png';
import cssIcon from '../assets/css-icon.png';
import jsIcon from '../assets/javascript-icon.png';
import reactIcon from '../assets/react-icon.png';
import nodeIcon from '../assets/nodejs-icon.png';
import figmaIcon from '../assets/figma-icon.png';
import csharpIcon from '../assets/csharp-icon.png';
import sqlIcon from '../assets/sql-icon.png';

function Skills() {
  // Array of skill objects — each has a name and icon
  const skills = [
    { name: 'HTML', icon: htmlIcon },
    { name: 'CSS', icon: cssIcon },
    { name: 'JavaScript', icon: jsIcon },
    { name: 'React', icon: reactIcon },
    { name: 'Node.js', icon: nodeIcon },
    { name: 'Figma', icon: figmaIcon },
    { name: 'C#', icon: csharpIcon },
    { name: 'SQL', icon: sqlIcon },
  ];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      {/* Loop through each skill and display its name and icon */}
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-chip">
            <img src={skill.icon} alt={skill.name} className="skill-icon" />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
