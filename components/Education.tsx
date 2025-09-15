import React from 'react';
import { EDUCATION_DATA } from '../constants';

const Education: React.FC = () => {
    return (
        <div className="p-6 card-border rounded-lg">
            <h3 className="font-bold text-lg text-white mb-4">Cursos</h3>
            <div className="space-y-4">
                {EDUCATION_DATA.map((item, index) => (
                    <div key={index}>
                        <p className="text-xs text-gray-500">{item.period}</p>
                        <h4 className="font-bold text-white">{item.institution}</h4>
                        <p className="text-sm text-gray-400">{item.degree}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Education;