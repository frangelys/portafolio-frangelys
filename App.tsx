import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import ProjectModal from './components/ProjectModal';
import { PROJECTS } from './constants';
import type { Project } from './types';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleProjectClick = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#1a1a1a]">
      <div className="w-full max-w-6xl mx-auto p-4 md:p-8">
        <Header />
        <main className="mt-8 space-y-16"> {/* Aumenté el espacio entre secciones */}
          <About />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <Education />
              <Experience />
            </div>
            <div className="space-y-8">
              <Skills />
            </div>
          </div>
          <Projects projects={PROJECTS} onProjectClick={handleProjectClick} />
          <Gallery /> {/* <-- 2. Añadir el componente Gallery aquí */}
        </main>
        <Footer />
      </div>
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;