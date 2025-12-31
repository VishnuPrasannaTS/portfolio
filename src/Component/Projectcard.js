import React from 'react';


const ProjectCard = ({ project }) => {
  return (
    <div style={{border: '1px solid #ccc', padding: '15px', margin: '10px'}}>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p><strong>Tech Stack:</strong> {project.techStack.join(', ')}</p>
      {project.demoLink && <a href={project.demoLink} target="_blank" rel="noreferrer">Live Demo</a>}
      {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer"> GitHub</a>}
    </div>
  );
};

export default ProjectCard;
