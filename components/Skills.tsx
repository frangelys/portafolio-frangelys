import React from 'react';
import { SOFTWARE_SKILLS, GENERAL_SKILLS, LANGUAGES } from '../constants';
import type { SoftwareSkill, Language } from '../types';

const SoftwareSkillCard: React.FC<{ skill: SoftwareSkill }> = ({ skill }) => (
    <div className="flex items-center space-x-4">
        <div className="bg-gray-700 p-2 rounded-md">
            <skill.icon className="w-6 h-6 text-orange-500" />
        </div>
        <div>
            <h4 className="font-bold text-white">{skill.name}</h4>
            <p className="text-sm text-gray-400">{skill.description}</p>
        </div>
    </div>
);

const Skills: React.FC = () => {
    return (
        <>
            <div className="p-6 card-border rounded-lg">
                <h3 className="font-bold text-lg text-white mb-4">Habilidades de software</h3>
                <div className="space-y-4">
                    {SOFTWARE_SKILLS.map(skill => (
                        <SoftwareSkillCard key={skill.name} skill={skill} />
                    ))}
                </div>
            </div>

            <div className="p-6 card-border rounded-lg">
                <h3 className="font-bold text-lg text-white mb-4">Habilidades</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                    {GENERAL_SKILLS.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
            </div>

            <div className="p-6 card-border rounded-lg">
                <h3 className="font-bold text-lg text-white mb-4">Lenguaje</h3>
                <div>
                    {LANGUAGES.map(lang => (
                        <div key={lang.name} className="flex justify-between items-baseline">
                            <p className="text-gray-300">{lang.name}</p>
                            <p className="text-xs text-gray-500">{lang.level}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Skills;