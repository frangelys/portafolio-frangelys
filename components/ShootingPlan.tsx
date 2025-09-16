import React, { useState, useMemo } from 'react';
import type { ShootingPlan, ProductionPhase } from '../types';

interface ShootingPlanProps {
  data: ShootingPlan[];
}

// Pequeño componente interno para mostrar las tablas de rodaje
const RodajeTable: React.FC<{ phase: ProductionPhase }> = ({ phase }) => (
  <div className="space-y-12">
    {phase.shootingDays?.map((day, dayIndex) => (
      <div key={dayIndex} className="bg-[#2a2a2a] rounded-lg shadow-lg overflow-hidden card-border">
        <div className="p-4 bg-gray-800/50 flex justify-between items-center">
          <h3 className="font-bold text-xl text-white">{day.title}</h3>
          <span className="text-sm text-gray-400 font-mono">{day.date}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
              <tr>
                <th scope="col" className="px-4 py-3">SEC</th>
                <th scope="col" className="px-4 py-3">ESC</th>
                <th scope="col" className="px-4 py-3">D/N</th>
                <th scope="col" className="px-4 py-3">I/E</th>
                <th scope="col" className="px-4 py-3">Locación</th>
                <th scope="col" className="px-4 py-3">Descripción</th>
                <th scope="col" className="px-4 py-3">Personajes</th>
              </tr>
            </thead>
            <tbody>
              {day.items.map((item, itemIndex) => (
                <tr key={`${dayIndex}-${itemIndex}`} className="border-b border-gray-700 hover:bg-gray-800/50">
                  <td className="px-4 py-4 font-medium">{item.sec}</td>
                  <td className="px-4 py-4">{item.esc}</td>
                  <td className="px-4 py-4"><span className={`px-2 py-1 rounded-full text-xs ${item.dn === 'DÍA' || item.dn === 'TARDE' ? 'bg-yellow-900 text-yellow-300' : 'bg-blue-900 text-blue-300'}`}>{item.dn}</span></td>
                  <td className="px-4 py-4">{item.ie}</td>
                  <td className="px-4 py-4">{item.location}</td>
                  <td className="px-4 py-4">{item.description}</td>
                  <td className="px-4 py-4">{item.characters}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ))}
  </div>
);

// Pequeño componente interno para mostrar las listas de tareas
const TasksList: React.FC<{ phase: ProductionPhase }> = ({ phase }) => (
  <div className="bg-[#2a2a2a] rounded-lg shadow-lg p-6 card-border">
    <ul className="space-y-4">
      {phase.tasks?.map((task, index) => (
        <li key={index} className="flex flex-col sm:flex-row border-b border-gray-700 pb-2">
          <strong className="text-white font-bold w-full sm:w-1/3 md:w-1/4 mb-1 sm:mb-0">{task.title}</strong>
          <span className="text-gray-400">{task.description}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ShootingPlan: React.FC<ShootingPlanProps> = ({ data }) => {
  const [activeProject, setActiveProject] = useState<string>(data[0]?.projectTitle || '');

  const projectFilters = useMemo(() => data.map(p => p.projectTitle), [data]);
  
  const selectedPlan = useMemo(() => {
    return data.find(p => p.projectTitle === activeProject);
  }, [data, activeProject]);

  return (
    <section id="shooting-plan" className="py-8">
      <h2 className="font-anton text-5xl text-center mb-8 text-gray-100 uppercase">Proceso de Producción</h2>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {projectFilters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveProject(filter)}
            className={`px-4 py-2 text-sm font-bold rounded-full transition-colors duration-300 ${
              activeProject === filter 
              ? 'f-fv text-white' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {selectedPlan ? (
        <div className="space-y-16">
          {selectedPlan.phases.map((phase, index) => (
            <div key={index}>
              <h3 className="font-anton text-3xl text-white-500 mb-2">{phase.phaseTitle}</h3>
              <p className="text-sm text-gray-500 mb-4 font-mono">{phase.dateRange}</p>
              
              {phase.shootingDays && <RodajeTable phase={phase} />}
              {phase.tasks && <TasksList phase={phase} />}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400">Selecciona un proyecto para ver su proceso de producción.</p>
      )}
    </section>
  );
};

export default ShootingPlan;