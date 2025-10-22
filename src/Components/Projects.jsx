// Each project displays an image, description, and technologies used

import React from 'react';
import '../App.css';

// Import project images
import gadgetShowcaseImg from '../assets/gadget-showcase.png';
import pineCityZooImg from '../assets/pine-city-zoo.png';
import gymManagementImg from '../assets/gym-management.png';

function Projects() {
  // Array of project details
  const projects = [
    { 
      title: 'Gadget Showcase Website',
      description: 'A modern website built with HTML, CSS, and JavaScript to display tech gadgets in a searchable showcase. Includes search, bookmarking, and printing gadget info.',
      tech: 'HTML, CSS, JavaScript',
      image: gadgetShowcaseImg
    },
    { 
      title: 'Pine City Zoo Website',
      description: 'A responsive website designed to showcase a fictional zoo. Includes animal information, gallery, and contact details.',
      tech: 'HTML, CSS, JavaScript',
      image: pineCityZooImg
    },
    { 
      title: 'Gym Management System',
      description: 'A Windows Forms app integrated with SQL Server to manage gym members. Includes add, update, search, and delete features.',
      tech: 'C#, .NET, SQL Server',
      image: gymManagementImg
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      {/* Loop to display all projects as cards */}
      <div className="project-list">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.image} alt={project.title} className="project-image" />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="tech-used"><strong>Tech Used:</strong> {project.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
