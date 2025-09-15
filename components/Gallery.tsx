import React, { useState, useMemo } from 'react';
import { ALL_GALLERY_IMAGES, PROJECTS } from '../constants';
import GalleryModal from './GalleryModal'; // <-- Importa el nuevo modal

const IMAGES_PER_PAGE = 12;

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('Todos');
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  // Estado para manejar el modal de la galería
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filters = useMemo(() => ['Todos', ...PROJECTS.map(p => p.title)], []);

  const filteredImages = useMemo(() => {
    if (activeFilter === 'Todos') return ALL_GALLERY_IMAGES;
    return ALL_GALLERY_IMAGES.filter(image => image.projectTitle === activeFilter);
  }, [activeFilter]);

  const totalPages = Math.ceil(filteredImages.length / IMAGES_PER_PAGE);
  const startIndex = (currentPage - 1) * IMAGES_PER_PAGE;
  const currentImages = filteredImages.slice(startIndex, startIndex + IMAGES_PER_PAGE);

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  // Funciones para el modal
  const handleImageClick = (indexInFilteredList: number) => {
    setSelectedImageIndex(indexInFilteredList);
  };

  const handleCloseModal = () => {
    setSelectedImageIndex(null);
  };

  const handlePrevImage = () => {
    if (selectedImageIndex === null) return;
    const newIndex = selectedImageIndex === 0 ? filteredImages.length - 1 : selectedImageIndex - 1;
    setSelectedImageIndex(newIndex);
  };

  const handleNextImage = () => {
    if (selectedImageIndex === null) return;
    const newIndex = selectedImageIndex === filteredImages.length - 1 ? 0 : selectedImageIndex + 1;
    setSelectedImageIndex(newIndex);
  };

  return (
    <section id="gallery" className="py-8">
      <h2 className="font-anton text-5xl text-center mb-8 text-gray-100 uppercase">Galería de Fotos</h2>
      
      {/* Filtros */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => handleFilterClick(filter)}
            className={`px-4 py-2 text-sm font-bold rounded-full transition-colors duration-300 ${
              activeFilter === filter 
              ? 'bg-orange-600 text-white' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid de Imágenes con onClick */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {currentImages.map((image, index) => {
          const actualIndex = startIndex + index;
          return (
            <div 
              key={`${image.src}-${actualIndex}`} 
              className="group overflow-hidden rounded-lg card-border aspect-square cursor-pointer"
              onClick={() => handleImageClick(actualIndex)}
            >
              <img 
                src={image.src} 
                alt={`Imagen de ${image.projectTitle}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                loading="lazy"
              />
            </div>
          )
        })}
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button 
            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} 
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          <span className="text-gray-300 font-mono">
            Página {currentPage} de {totalPages}
          </span>
          <button 
            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} 
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Siguiente
          </button>
        </div>
      )}

      {/* Renderizado condicional del Modal */}
      {selectedImageIndex !== null && (
        <GalleryModal 
          images={filteredImages}
          currentIndex={selectedImageIndex}
          onClose={handleCloseModal}
          onPrev={handlePrevImage}
          onNext={handleNextImage}
        />
      )}
    </section>
  );
};

export default Gallery;