import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-8 py-6 border-t border-gray-800">
      <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
        <div className="text-sm">
          <p className="text-orange-500 font-bold">Frangelys V. Fuguet F.</p>
          <p className="text-gray-400">Creadora Audiovisual</p>
        </div>
        <div className="text-xs text-gray-500 max-w-xs">
          <p>Este portafolio contiene una selección de mis trabajos y asignaciones. Todos los derechos reservados.</p>
        </div>
        <div className="text-sm text-gray-400">
          <p>Copyright &copy; 2025</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;