import type { Project, EducationItem, ExperienceItem, SoftwareSkill, Language } from './types';
import { CameraIcon, EditIcon, UsersIcon, GeminiIcon } from './components/IconComponents';

export const ABOUT_ME_TEXT = "Soy Frangelys Fuguet, una creadora de contenido audiovisual apasionada por contar historias. Con experiencia en guion, producción y edición, me especializo en transformar ideas en piezas visuales cautivadoras, desde reels para redes sociales hasta cortometrajes. Me encanta experimentar con nuevos formatos y siempre estoy buscando formas creativas de conectar con la audiencia.";

// 👇 Actualizado
export const AUTHOR_IMAGE = "/img/yo.jpg";

export const EDUCATION_DATA: EducationItem[] = [
    { period: '2025', institution: 'Academia "Punto y Seguido"', degree: 'Clínica Audiovisual "Foto Fija"' },
    { period: '2024', institution: 'Curso Online', degree: 'Creación de Contenido UGC' },
    { period: '2023', institution: 'Curso "Crenne Class"', degree: 'Taller de Fotografía Inicial' },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
    { period: '2024', company: 'Cortometraje "6:13"', role: 'Directora' },
    { period: '2023', company: 'Cortometraje "Film Minuto"', role: 'Asistente de Dirección y de Cámara' },
    { period: '2023', company: 'Cortometraje "Vinotinto"', role: 'Directora y Actriz' },
    { period: '2022', company: 'Documental "Nusita"', role: 'Dirección de Arte' },
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
    { name: 'CapCut', description: 'Edición de video ágil', icon: EditIcon },
    { name: 'Canva', description: 'Recursos gráficos', icon: UsersIcon },
    { name: 'Trello', description: 'Organización de proyectos', icon: CameraIcon },
    { name: 'Gemini', description: 'Asistencia creativa', icon: GeminiIcon },
];

export const GENERAL_SKILLS: string[] = [
    'Creación de Guion Literario',
    'Desarrollo de Plan de Rodaje',
    'Manejo y Composición de Fotografía',
    'Creación de Contenido para Redes',
];

export const LANGUAGES: Language[] = [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'A1' },
    { name: 'Coreano', level: 'A1' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Nusita',
    role: 'Dirección de Arte',
    tool: 'Cámara profesional',
    videoUrl: 'https://videos.pexels.com/video-files/3209828/3209828-hd_1280_720_25fps.mp4',
    galleryImages: [
      'https://images.pexels.com/photos/194094/pexels-photo-194094.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/1388944/pexels-photo-1388944.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    thumbnail: 'https://images.pexels.com/photos/1034662/pexels-photo-1034662.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Vinotinto',
    role: 'Directora y Actriz',
    tool: 'Teléfono',
    videoUrl: 'https://videos.pexels.com/video-files/853878/853878-hd_1280_720_30fps.mp4',
    galleryImages: [
      'https://images.pexels.com/photos/289586/pexels-photo-289586.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/235615/pexels-photo-235615.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    thumbnail: 'https://images.pexels.com/photos/33545/sunrise-phu-quoc-island-ocean.jpg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Film Minuto',
    role: 'Asistente de Dirección',
    tool: 'Teléfono',
    videoUrl: 'https://videos.pexels.com/video-files/3129957/3129957-hd_1280_720_24fps.mp4',
    galleryImages: [
      'https://images.pexels.com/photos/347141/pexels-photo-347141.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      'https://images.pexels.com/photos/3274903/pexels-photo-3274903.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ],
    thumbnail: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    title: '6:13',
    role: 'Directora',
    tool: 'Teléfono',
    // 👇 Actualizado
    videoUrl: 'https://www.youtube.com/embed/Z0F6WaOZf1U',
    galleryImages: [
      // 👇 Actualizado
      '/img/gallery/613/1.jpg',
      '/img/gallery/613/2.jpg',
      '/img/gallery/613/3.jpg',
      '/img/gallery/613/4.jpg',
      '/img/gallery/613/5.jpg',
      '/img/gallery/613/6.jpg',
      '/img/gallery/613/7.jpg',
    ],
    // 👇 Actualizado
    thumbnail: '/thumbnail/613/613.jpg',
  },
];

// Constante derivada para ser usada exclusivamente por el componente Gallery
export const ALL_GALLERY_IMAGES = PROJECTS.flatMap(project => 
  project.galleryImages.map(imageSrc => ({
    src: imageSrc,
    projectTitle: project.title // Esta es la etiqueta para filtrar
  }))
);