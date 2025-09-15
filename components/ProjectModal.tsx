import React, { useEffect } from 'react';
import type { Project } from '../types';
import { XMarkIcon } from './IconComponents';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);


  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" 
      onClick={onClose}
    >
      <div 
        className="bg-[#2a2a2a] rounded-lg shadow-2xl w-full max-w-4xl relative card-border max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white z-10 transition-colors"
          aria-label="Cerrar modal"
        >
          <XMarkIcon className="w-8 h-8" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="aspect-video bg-black md:rounded-l-lg overflow-hidden">
            
            {/* --- 👇 SECCIÓN MODIFICADA --- */}
            <iframe
              className="w-full h-full"
              src={project.videoUrl}
              title={project.title} // Importante para accesibilidad
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
            {/* --- FIN DE LA SECCIÓN MODIFICADA --- */}

          </div>

          <div className="p-8 flex flex-col justify-center">
            <h2 className="font-anton text-4xl lg:text-5xl text-white">{project.title}</h2>
            <div className="mt-4 space-y-2 text-lg text-gray-300">
              <p><strong className="font-semibold text-gray-100">Rol:</strong> {project.role}</p>
              <p><strong className="font-semibold text-gray-100">Herramienta:</strong> {project.tool}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;