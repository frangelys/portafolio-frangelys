import type React from 'react';

// --- TIPOS EXISTENTES ---

export interface SoftwareSkill {
  name: string;
  description: string;
  icon: React.FC<{className?: string}>;
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Project {
  id: number;
  title: string;
  role: string;
  tool: string;
  videoUrl: string;
  galleryImages: string[];
  thumbnail: string;
}

// --- 👇 TIPOS ACTUALIZADOS Y AMPLIADOS PARA EL PLAN DE RODAJE ---

export interface PlanItem {
  sec: string;
  esc: string;
  dn: string;
  ie: string;
  location: string;
  description: string;
  characters: string;
}

export interface ShootingDay {
  title: string;
  date: string;
  items: PlanItem[];
}

// Nuevo tipo para tareas de Pre y Post producción
export interface PhaseTask {
  title: string;
  description: string;
}

// Nuevo tipo para cada fase principal
export interface ProductionPhase {
  phaseTitle: string;
  dateRange: string;
  tasks?: PhaseTask[]; // Usado para Pre y Post
  shootingDays?: ShootingDay[]; // Usado para Producción (Rodaje)
}

// El tipo principal ahora contiene las fases
export interface ShootingPlan {
  projectTitle: string;
  phases: ProductionPhase[];
}

export interface ScriptScene {
  setting: string;
  content: string[];
}

export interface LiteraryScript {
  projectTitle: string;
  scenes: ScriptScene[];
}