import type React from 'react';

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