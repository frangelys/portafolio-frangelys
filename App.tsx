import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ShootingPlan from './components/ShootingPlan';
import LiteraryScript from './components/LiteraryScript';
import Gallery from './components/Gallery';
import ProjectModal from './components/ProjectModal';
// 👇 CORRECCIÓN: Asegúrate de que el nombre aquí coincida con la constante en constants.ts
import { PROJECTS, SHOOTING_PLANS_DATA, LITERARY_SCRIPTS_DATA } from './constants'; 
import type { Project } from './types';

import '/src/index.css';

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
        <main className="mt-8 space-y-16">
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
          
          {/* 👇 Aquí se renderiza el componente del plan de rodaje */}
          <ShootingPlan data={SHOOTING_PLANS_DATA} />

          {/* 👇 3. AÑADE EL NUEVO COMPONENTE AQUÍ */}
          <LiteraryScript data={LITERARY_SCRIPTS_DATA} />

          <Gallery />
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