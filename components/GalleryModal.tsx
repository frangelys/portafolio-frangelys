import React, { useEffect } from 'react';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from './IconComponents';

type GalleryImage = {
  src: string;
  projectTitle: string;
};

interface GalleryModalProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const GalleryModal: React.FC<GalleryModalProps> = ({ images, currentIndex, onClose, onPrev, onNext }) => {
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  if (currentIndex < 0 || currentIndex >= images.length) {
    return null;
  }

  const currentImage = images[currentIndex];

  return (
    <div 
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* --- BOTONES Y ELEMENTOS DEL MODAL (SIN CAMBIOS) --- */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-white z-50 transition-colors"
        aria-label="Cerrar galería"
      >
        <XMarkIcon className="w-10 h-10" />
      </button>
      <button 
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors z-10"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Imagen anterior"
      >
        <ChevronLeftIcon className="w-8 h-8" />
      </button>
      <button 
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors z-10"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Siguiente imagen"
      >
        <ChevronRightIcon className="w-8 h-8" />
      </button>
      
      {/* --- 👇 ÁREA DE LA IMAGEN (MODIFICADA) --- */}
      <div 
        className="w-full h-full flex flex-col items-center justify-center" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Contenedor que crece para ocupar el espacio disponible */}
        <div className="flex-grow w-full max-w-6xl relative">
          {/* 2. Imagen posicionada absolutamente para llenar el contenedor */}
          <img 
            src={currentImage.src} 
            alt={`Imagen de ${currentImage.projectTitle}`}
            className="absolute top-0 left-0 w-full h-full object-contain"
          />
        </div>
        
        {/* 3. Contenedor para el título que no se encoge */}
        <div className="flex-shrink-0 pt-4">
          <p className="text-center text-white text-lg font-semibold">{currentImage.projectTitle}</p>
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;