import type { Project, EducationItem, ExperienceItem, SoftwareSkill, Language, PlanItem, ShootingDay, ShootingPlan } from './types';
import { CameraIcon, EditIcon, UsersIcon, GeminiIcon } from './components/IconComponents';

// --- SECCIÓN DE TEXTOS Y DATOS PERSONALES ---

export const ABOUT_ME_TEXT = "Soy Frangelys Fuguet, una creadora de contenido audiovisual apasionada por contar historias. Con experiencia en guion, producción y edición, me especializo en transformar ideas en piezas visuales cautivadoras, desde reels para redes sociales hasta cortometrajes. Me encanta experimentar con nuevos formatos y siempre estoy buscando formas creativas de conectar con la audiencia.";

export const AUTHOR_IMAGE = "/img/yo.jpg";

// --- SECCIONES DE EDUCACIÓN, EXPERIENCIA Y HABILIDADES ---

export const EDUCATION_DATA: EducationItem[] = [
    { period: '2025', institution: 'Academia "Punto y Seguido"', degree: 'Clínica Audiovisual "Foto Fija"' },
    { period: '2024', institution: 'Curso Online', degree: 'Taller de Fotografía' },
    { period: '2023', institution: 'Curso "Crenne Class"', degree: 'Creación de Contenido UGC' },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
    { period: '2024', company: 'Cortometraje "6:13"', role: 'Directora' },
    { period: '2023', company: 'Cortometraje "Film Minuto"', role: 'Asistente de Dirección y de Cámara' },
    { period: '2023', company: 'Cortometraje "Vinotinto"', role: 'Directora y Actriz' },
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

// --- SECCIÓN DE PROYECTOS ---

export const PROJECTS: Project[] = [
 {
    id: 1,
    title: '6:13',
    role: 'Directora',
    tool: 'Teléfono',
    videoUrl: 'https://www.youtube.com/embed/Z0F6WaOZf1U',
    galleryImages: [
      '/img/gallery/613/1.jpg', '/img/gallery/613/2.jpg', '/img/gallery/613/3.jpg', 
      '/img/gallery/613/4.jpg', '/img/gallery/613/5.jpg', '/img/gallery/613/6.jpg', 
      '/img/gallery/613/7.jpg', '/img/gallery/613/8.jpg', '/img/gallery/613/9.jpg', 
      '/img/gallery/613/10.jpg', '/img/gallery/613/11.jpg', '/img/gallery/613/12.jpg', 
      '/img/gallery/613/13.jpg', '/img/gallery/613/14.jpg', '/img/gallery/613/15.jpg', 
      '/img/gallery/613/16.jpg', '/img/gallery/613/17.jpg', '/img/gallery/613/18.jpg', 
      '/img/gallery/613/19.jpg', '/img/gallery/613/20.jpg',
    ],
    thumbnail: '/thumbnail/613/613.jpg',
  },
  {
    id: 2,
    title: 'Vinotinto',
    role: 'Directora y Actriz',
    tool: 'Teléfono',
    videoUrl: '/movies/vinotinto.mp4',
    galleryImages: [
      '/img/gallery/vinotinto/1.jpg', '/img/gallery/vinotinto/2.jpg', 
      '/img/gallery/vinotinto/3.jpg', '/img/gallery/vinotinto/4.jpg',
      '/img/gallery/vinotinto/5.jpg', '/img/gallery/vinotinto/6.jpg',
      '/img/gallery/vinotinto/7.jpg', '/img/gallery/vinotinto/8.jpg',
      '/img/gallery/vinotinto/9.jpg', '/img/gallery/vinotinto/10.jpg',
      '/img/gallery/vinotinto/11.jpg', '/img/gallery/vinotinto/12.jpg',
      '/img/gallery/vinotinto/13.jpg', '/img/gallery/vinotinto/14.jpg',
      '/img/gallery/vinotinto/15.jpg', '/img/gallery/vinotinto/16.jpg',
      '/img/gallery/vinotinto/17.jpg',
    ],
    thumbnail: '/thumbnail/vinotinto/vinotinto.jpg',
  },
  {
    id: 3,
    title: 'Film Minuto',
    role: 'Asistente de Dirección',
    tool: 'Teléfono',
    videoUrl: 'https://www.youtube.com/embed/CsVt8XgwY4I',
    galleryImages: [
      '/img/gallery/filmminuto/1.jpg', '/img/gallery/filmminuto/2.jpg',
      '/img/gallery/filmminuto/3.jpg', '/img/gallery/filmminuto/4.jpg',
      '/img/gallery/filmminuto/5.jpg', '/img/gallery/filmminuto/6.jpg',
      '/img/gallery/filmminuto/7.jpg', '/img/gallery/filmminuto/8.jpg',
      '/img/gallery/filmminuto/9.jpg', '/img/gallery/filmminuto/10.jpg',
      '/img/gallery/filmminuto/11.jpg', '/img/gallery/filmminuto/12.jpg',
      '/img/gallery/filmminuto/13.jpg', '/img/gallery/filmminuto/14.jpg',
    ],
    thumbnail: '/thumbnail/Conquienhable/Conquienhable.jpg', 
  },
];

// --- SECCIÓN DE PLANES DE RODAJE ---

export const SHOOTING_PLANS_DATA: ShootingPlan[] = [
  {
    projectTitle: '6:13',
    phases: [
      {
        phaseTitle: 'Pre-producción',
        dateRange: '08 de Noviembre 2024 al 09 de Febrero 2025',
        tasks: [
          { title: 'Diciembre 2024', description: 'Realización del guion técnico y literario' },
          { title: '04 de Febrero 2025', description: 'Casting de personajes' },
          { title: '07 y 08 de Febrero 2025', description: 'Pre-gira de locaciones' },
        ]
      },
      {
        phaseTitle: 'Producción (Rodaje)',
        dateRange: '10 de Febrero al 20 de Febrero 2025',
        shootingDays: [
          {
            title: 'DÍA 1', date: '10 de Febrero del 2025', items: [
              { sec: '1', esc: '1', dn: 'DÍA', ie: 'INT', location: 'APARTAMENTO/HABITACIÓN', description: 'CASA DE RICHI', characters: 'RICHI' },
              { sec: '1', esc: '2', dn: 'DÍA', ie: 'INT', location: 'APARTAMENTO/BAÑO', description: 'BAÑO DE RICHI', characters: 'RICHI' },
              { sec: '1', esc: '3', dn: 'DÍA', ie: 'INT', location: 'APARTAMENTO/COCINA', description: 'COCINA DE RICHI', characters: 'RICHI' },
              { sec: '1', esc: '3', dn: 'DÍA', ie: 'EXT', location: 'CALLE', description: 'CALLE CERCA DE LA CASA', characters: 'RICHI' },
              { sec: '6', esc: '9', dn: 'DÍA', ie: 'INT', location: 'APARTAMENTO/HABITACIÓN', description: 'CASA DE RICHI', characters: 'RICHI' },
            ]
          },
          {
            title: 'DÍA 2', date: '11 de Febrero del 2025', items: [
              { sec: '2', esc: '4', dn: 'NOCHE', ie: 'INT', location: 'DISCOTECA', description: 'BAR', characters: 'RICHI - MUJER' },
              { sec: '2', esc: '5', dn: 'NOCHE', ie: 'EXT', location: 'CALLE', description: 'CALLE CERCA DEL BAR', characters: 'RICHI - MUJER' },
            ]
          },
          {
            title: 'DÍA 3', date: '13 de Febrero del 2025', items: [
              { sec: '3', esc: '6', dn: 'NOCHE', ie: 'EXT', location: 'CALLE', description: 'CALLE', characters: 'RICHI - MUJER' },
            ]
          },
          {
            title: 'DÍA 4', date: '15 de Febrero del 2025', items: [
              { sec: '4', esc: '7', dn: 'TARDE', ie: 'EXT', location: 'MEDANOS', description: 'MEDANOS DE CORO', characters: 'RICHI' },
            ]
          },
          {
            title: 'DÍA 5', date: '18 de Febrero del 2025', items: [
              { sec: '5', esc: '8', dn: 'TARDE', ie: 'EXT', location: 'PLAYA', description: 'PLAYA - LA VELA DE CORO', characters: 'RICHI' },
            ]
          },
        ]
      },
      {
        phaseTitle: 'Post-producción',
        dateRange: '20 de Febrero al 25 de Febrero 2025',
        tasks: [
          { title: 'Edición', description: 'Selección de tomas y proceso del montaje del material grabado' },
          { title: 'Sonido', description: 'Edición de sonido y efectos sonoros' },
          { title: 'Música', description: 'Selección de música para el proyecto' },
          { title: 'Revisión y Feedback', description: 'Proyección interna para recibir comentarios del equipo' },
        ]
      }
    ]
  },
];

// --- SECCIÓN DE GALERÍA (CONSTANTE DERIVADA) ---

export const ALL_GALLERY_IMAGES = PROJECTS.flatMap(project => 
  project.galleryImages.map(imageSrc => ({
    src: imageSrc,
    projectTitle: project.title
  }))
);