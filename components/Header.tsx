import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 card-border rounded-lg">
      <div className="flex justify-between items-start px-6 md:px-8">
        <div>
          <p className="text-sm text-gray-400">Actualizado</p>
          <h1 className="font-anton text-6xl md:text-8xl lg:text-9xl text-gray-100 uppercase tracking-wider">
            Portfolio
          </h1>
        </div>
        <div className="text-right">
          <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">2025</span>
        </div>
      </div>
      <div className="flex justify-between items-center mt-4 px-6 md:px-8 border-t border-gray-700 pt-4">
        <p className="text-sm text-gray-400">Produccion & Cinematografía</p>
        <p className="text-sm text-gray-200">Frangelys V. Fuguet F.</p>
      </div>
    </header>
  );
};

export default Header;