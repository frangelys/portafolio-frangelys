// Crea este nuevo archivo: /src/components/LiteraryScript.tsx

import React, { useState, useMemo } from 'react';
import type { LiteraryScript } from '../types';

interface LiteraryScriptProps {
  data: LiteraryScript[];
}

const LiteraryScript: React.FC<LiteraryScriptProps> = ({ data }) => {
  const [activeProject, setActiveProject] = useState<string>(data[0]?.projectTitle || '');

  const projectFilters = useMemo(() => data.map(p => p.projectTitle), [data]);
  
  const selectedScript = useMemo(() => {
    return data.find(p => p.projectTitle === activeProject);
  }, [data, activeProject]);

  return (
    <section id="literary-script" className="py-8">
      <h2 className="font-anton text-5xl text-center mb-8 text-gray-100 uppercase">Guiones Literarios</h2>

      {/* Filtros de Proyecto */}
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

      {/* Visualizador del Guion */}
      {selectedScript ? (
        <div className="bg-[#2a2a2a] rounded-lg shadow-lg p-6 md:p-8 card-border font-mono text-gray-300">
          <div className="space-y-6">
            {selectedScript.scenes.map((scene, index) => (
              <div key={index} className="border-b border-gray-700 pb-4 last:border-b-0">
                <h4 className="font-bold text-lg text-white mb-2 uppercase">{scene.setting}</h4>
                <div className="space-y-2 text-gray-400">
                  {scene.content.map((line, lineIndex) => (
                    <p key={lineIndex}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-400">Selecciona un proyecto para ver su guion.</p>
      )}
    </section>
  );
};

export default LiteraryScript;