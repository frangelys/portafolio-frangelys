import React from 'react';
import type { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  return (
    <div 
      className="group relative overflow-hidden rounded-lg cursor-pointer card-border hover:border-orange-600 transition-all duration-300"
      onClick={onClick}
    >
      <img src={project.thumbnail} alt={project.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300"></div>
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="font-bold text-2xl text-white drop-shadow-md">{project.title}</h3>
        <p className="text-gray-300 drop-shadow-md">{project.role}</p>
      </div>
    </div>
  );
};

const Projects: React.FC<ProjectsProps> = ({ projects, onProjectClick }) => {
  return (
    <section id="projects" className="py-8">
      <h2 className="font-anton text-5xl text-center mb-8 text-gray-100 uppercase">Proyectos Recientes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onClick={() => onProjectClick(project)} />
        ))}
      </div>
    </section>
  );
};

export default Projects;