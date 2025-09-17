import type { Project, EducationItem, ExperienceItem, SoftwareSkill, Language, PlanItem, ShootingDay, ShootingPlan, LiteraryScript} from './types';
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
    { period: '2025', company: 'Cortometraje "6:13"', role: 'Directora' },
    { period: '2024', company: 'Cortometraje "Con quien hable"', role: 'Asistente de Dirección y de Cámara' },
    { period: '2024', company: 'Cortometraje "Vinotinto"', role: 'Directora y Actriz' },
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
    title: 'Con quien Hable',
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

// --- SECCIÓN DE GUIONES LITERARIOS ---

export const LITERARY_SCRIPTS_DATA: LiteraryScript[] = [
  {
    projectTitle: '6:13',
    scenes: [
      {
        setting: 'ESC 1: INT. CASA DE RICHI/HABITACIÓN – DIA (6:13AM)',
        content: [
          'RICHI (22) joven alto, cabello castaño, ojos marrones, delgado.',
          'La alarma suena en toda la habitación, RICHI se despierta sobresaltado y apaga la alarma observando la hora que marcan las 6:13 AM.',
          'Se sienta a la orilla de la cama y mira un punto fijo en la pared por un largo rato, hasta que un sonido del exterior lo saca de su trance, para luego levantarse e ir al baño.',
        ]
      },
      {
        setting: 'ESC 2: INT. CASA DE RICHI/BAÑO – DIA',
        content: [
          'Entra, mirando su reflejo exhausto en el espejo, toma su cepillo del lavamanos junto a la crema casi vacía y se cepilla, terminando por tomar una ducha y vestirse con la ropa del día.',
        ]
      },
      {
        setting: 'ESC 3: INT. CASA DE RICHI/COCINA-SALA – DIA',
        content: [
          'RICHI va a la cocina y observa el desorden que tiene en ella, suspira y busca entre los trates sucios lo que necesita para preparar su desayuno, toma los huevos de la alacena junto al pan, y comienza a cocinar, coloca la cafetera en el fuego mientras sirve los huevos revueltos y dos rebanadas de pan que unta con mantequilla.',
          'Se sobresalta cuando escucha el pitido que anuncia que el café está listo, voltea para apagarlo y servirlo, busca el frasco donde tiene la azúcar, pero ésta está vacío, lo vuelve a colocar donde estaba y se sienta para desayunar.',
          'Cuando termina coloca todo sobre el lavaplatos, busca sus llaves, cierra todas las puertas y ventanas y sale para irse a trabajar.',
        ]
      },
      {
        setting: 'ESC 4: EXT. CALLE – DIA',
        content: [
          'RICHI va por las calles de la ciudad, camino a la plaza donde toca todas las mañanas.',
          'Llega y se sienta en el banco, revisa la lista de canciones del día y afina las cuerdas de la guitarra.',
          'Coloca el estuche de esta en el suelo y, después de un rato, con la guitarra lista, empieza su primera canción del día.',
          'Poco a poco la gente se va acercando, otros lo ignoran, y unos cuantos dejan dinero sobre su estuche.',
          'Varias canciones después, toma unos minutos para dejar descansar sus manos y tomar un poco de agua, observa la hora (2:43PM) dando un último vistazo a su alrededor, donde personas esperan a que siga con el espectáculo, sonríe hacia ellos mientras toma su guitarra para seguir.',
        ]
      },
      {
        setting: 'ESC 5: EXT. PLAZA – TARDE',
        content: [
          'La tarde llega y RICHI culmina su última canción, con los aplausos de la gente a su alrededor, que se dispersa después de dejar algo de dinero, RICHI levanta la mirada al sentir una presencia, encontrando una mujer.',
          'MUJER (21). Estatura de 1.65 , cabello lacio y largo, ropa elegante y pulcra.',
          'De pie frente a RICHI, después que éste termina de tocar, lo mira fijo a los ojos, se acerca despacio, colocando un papel en el estuche, para luego darse la vuelta e irse, dejando a RICHI algo confundido, pero sigue guardando todo, tomando el papel que la mujer había colocado, donde se leía “13 de junio, 6:13”.',
          'RICHI frunce el ceño, no entendiendo que significaba eso, pero se levanta, caminando hacia la primera tienda que encuentra.',
        ]
      },
      // ... Agrega las demás escenas aquí siguiendo la misma estructura
    ]
  },
  // ... Puedes agregar más guiones de otros proyectos aquí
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