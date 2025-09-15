import React from 'react';
import { EXPERIENCE_DATA } from '../constants';

const Experience: React.FC = () => {
    return (
        <div className="p-6 card-border rounded-lg">
            <h3 className="font-bold text-lg text-white mb-6">Experiencia</h3>
            <div className="relative space-y-8">
                <div className="absolute left-2.5 top-3 h-full w-0.5 bg-gray-700"></div>
                {EXPERIENCE_DATA.map((item, index) => (
                    <div key={index} className="relative pl-8">
                        <div className="absolute left-0 top-2.5 w-5 h-5 bg-gray-700 rounded-full border-4 border-[#1A1A1A]">
                            <div className="w-full h-full bg-orange-500 rounded-full"></div>
                        </div>
                        <p className="text-xs text-gray-500">{item.period}</p>
                        <h4 className="font-bold text-white">{item.company}</h4>
                        <p className="text-sm text-gray-400">{item.role}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Experience;