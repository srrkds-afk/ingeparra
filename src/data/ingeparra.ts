export type ProjectDiscipline =
  | 'Interventoría'
  | 'Construcción'
  | 'Edificaciones'
  | 'Mitigación y Protección';

export interface HeroFolio {
  id: string;
  index: string;
  workTitle: string;
  location: string;
  scopeLabel: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface HomeKpi {
  value: string;
  label: string;
}

export interface HomePillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'build' | 'field' | 'design';
}

export interface HomeApproachStep {
  index: string;
  title: string;
  description: string;
}

export interface HomeShowcaseWork {
  title: string;
  location: string;
  tag: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface BrochureMetric {
  index: string;
  value: string;
  title: string;
  description: string;
}

export interface CompanyValue {
  index: string;
  title: string;
  description: string;
}

export interface SpecialtyArea {
  index: string;
  title: string;
  description: string;
  countLabel: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  location: string;
  client: string;
  badge: string;
  discipline: ProjectDiscipline;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  secondaryImage?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
  primaryCaption?: string;
}

export interface ExecutedProjectEntry {
  title: string;
  location: string;
  client: string;
  discipline: ProjectDiscipline;
  year: string;
}

export const COMPANY = {
  shortName: 'INGEPARRA',
  legalName: 'INGEPARRA S.A.S.',
  fullName:
    'Interventorías, Asesorías, Consultorías, Servicios y Construcciones Parra S.A.S.',
  director: 'Ing. Lidia Shirley Parra García',
  directorCredentials:
    'Ingeniería Civil · Esp. Gerencia en Proyectos · Esp. Riesgos Laborales y SST (Licencia Ministerio de Salud)',
  founded: '2018',
  priorExperienceYears: '20+',
  address: 'Av. 9E N° 6N-59, Urb. Ceiba II',
  city: 'San José de Cúcuta, Norte de Santander',
  email: 'ing.interpar@hotmail.com',
  summary:
    'Somos una firma privada enfocada principalmente en la interventoría técnica, administrativa y financiera de obras civiles, complementada con asesoría, consultoría, diseño y construcción en Norte de Santander.',
  introLead:
    'Nacimos en 2018 en San José de Cúcuta sobre más de veinte años de experiencia directa en interventoría y seguimiento de obra, con una convicción clara: vigilar bien cada detalle protege la inversión y garantiza resultados que perduran.',
  introSupport:
    'Desde la revisión de estudios y presupuestos hasta el control diario en campo y el recibo final de obra, trabajamos al lado de cada cliente para que su proyecto se ejecute con calidad, cumplimiento y total transparencia.',
  mission:
    'Brindar valor agregado a los requerimientos y necesidades de nuestros clientes en el sector privado y público mediante servicios de ingeniería, construcción, interventoría, diseño, operación y gerencia de proyectos de infraestructura civil, industrial y energética.',
  vision:
    'Consolidarnos como una firma referente a nivel nacional e internacional en construcción, infraestructura civil e interventoría, destacada por su responsabilidad, los más altos estándares en seguridad y salud en el trabajo, y soluciones tecnológicas orientadas a la Industria 4.0.',
  valueProposition:
    'Unimos criterio técnico, trabajo en equipo y valores humanos para entregar soluciones integrales de construcción, interventoría, consultoría y gerencia con calidad, estabilidad, cumplimiento y eficiencia de recursos.',
  qualityPolicy:
    'Ejecutamos nuestras obras e interventorías bajo procesos innovadores, seguros y productivos, con personal altamente calificado comprometido con el cumplimiento normativo y la mejora continua.',
} as const;

export const NAV_ITEMS = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Experiencias', href: '/experiencias' },
] as const;

export const HERO_FOLIOS: HeroFolio[] = [
  {
    id: 'coliseo-colmenares',
    index: '01',
    workTitle: 'Adecuación del Coliseo Eustorgio Colmenares',
    location: 'San José de Cúcuta, Norte de Santander',
    scopeLabel: 'Infraestructura deportiva',
    image: '/images/hero-coliseo-colmenares.webp',
    width: 912,
    height: 774,
    alt: 'Vista aérea de la adecuación del Coliseo Eustorgio Colmenares en San José de Cúcuta, obra supervisada por INGEPARRA S.A.S.',
  },
  {
    id: 'parque-claret',
    index: '02',
    workTitle: 'Parque Principal del Barrio Claret',
    location: 'San José de Cúcuta, Norte de Santander',
    scopeLabel: 'Espacio público urbano',
    image: '/images/hero-parque-claret.webp',
    width: 1080,
    height: 845,
    alt: 'Fotografía aérea de la construcción y remodelación del Parque Principal del Barrio Claret en Cúcuta',
  },
  {
    id: 'pista-centenario',
    index: '03',
    workTitle: 'Segunda Etapa Estadio de Atletismo Centenario',
    location: 'Barrio Cúcuta 75 · San José de Cúcuta',
    scopeLabel: 'Escenario de atletismo',
    image: '/images/hero-pista-centenario.webp',
    width: 900,
    height: 673,
    alt: 'Pista atlética y gradería de la segunda etapa del Estadio de Atletismo Centenario en San José de Cúcuta',
  },
];

// Indicadores principales confirmados de portada (3 datos verificados por el cliente)
export const HOME_KPIS: HomeKpi[] = [
  { value: '160+', label: 'Proyectos realizados' },
  { value: '20+', label: 'Años de trayectoria' },
  { value: '2018', label: 'Constituidos en Cúcuta' },
];

// Pilares editoriales de portada (enfoque principal en interventoría, copy propio de INGEPARRA)
export const HOME_PILLARS: HomePillar[] = [
  {
    index: '01',
    title: 'Interventoría en terreno',
    subtitle: 'Control técnico, administrativo y financiero',
    description:
      'Es el corazón de nuestro trabajo. Acompañamos la ejecución día a día en obra para verificar materiales, cronogramas, presupuestos y normas, protegiendo la calidad y la inversión de cada cliente.',
    icon: 'field',
  },
  {
    index: '02',
    title: 'Asesoría y consultoría',
    subtitle: 'Estudios, revisión y acompañamiento',
    description:
      'Antes de iniciar cualquier frente de trabajo, revisamos diseños, ingeniería básica, permisos y presupuestos para anticipar riesgos y asegurar que el proyecto arranque sobre bases firmes.',
    icon: 'design',
  },
  {
    index: '03',
    title: 'Construcción y adecuación',
    subtitle: 'Ejecución con estándar de interventoría',
    description:
      'Aplicamos el mismo rigor con el que supervisamos a las obras que ejecutamos: edificaciones, escenarios, adecuaciones y proyectos llave en mano entregados con orden y cumplimiento.',
    icon: 'build',
  },
];

// Recorrido editorial de cómo trabaja INGEPARRA en la portada
export const HOME_APPROACH_STEPS: HomeApproachStep[] = [
  {
    index: '01',
    title: 'Revisamos y planeamos',
    description:
      'Analizamos planos, especificaciones, presupuestos y permisos desde el inicio para detectar riesgos a tiempo y fijar reglas claras en obra.',
  },
  {
    index: '02',
    title: 'Supervisamos con presencia real',
    description:
      'Hacemos seguimiento constante en terreno, verificando materiales, avances, seguridad del equipo y cumplimiento técnico en cada frente.',
  },
  {
    index: '03',
    title: 'Recibimos y entregamos con respaldo',
    description:
      'Cerramos cada etapa con informes claros y transparencia total, asegurando obras bien ejecutadas que responden por su inversión.',
  },
];

// Muestra fotográfica real en portada (3 obras verificadas del brochure)
export const HOME_SHOWCASE_WORKS: HomeShowcaseWork[] = [
  {
    title: 'Casa Campestre — Recta Corozal',
    location: 'San José de Cúcuta',
    tag: 'Diseño y Construcción',
    image: '/images/proyecto-casa-corozal-obra.webp',
    width: 802,
    height: 345,
    alt: 'Fachada construida de la Casa Campestre en la Recta Corozal ejecutada por INGEPARRA S.A.S.',
  },
  {
    title: 'Coliseo Eustorgio Colmenares',
    location: 'San José de Cúcuta',
    tag: 'Interventoría',
    image: '/images/hero-coliseo-colmenares.webp',
    width: 912,
    height: 774,
    alt: 'Vista aérea del Coliseo Eustorgio Colmenares en San José de Cúcuta tras su adecuación',
  },
  {
    title: 'Ronda Hídrica en Ábrego',
    location: 'Ábrego, Norte de Santander',
    tag: 'Mitigación y Protección',
    image: '/images/proyecto-ronda-hidrica-abrego.webp',
    width: 865,
    height: 408,
    alt: 'Muros en gaviones y canalización en piedra para la recuperación de la ronda hídrica en Ábrego',
  },
];

// Desglose por especialidad verificado del brochure institucional (página 8)
export const BROCHURE_METRICS: BrochureMetric[] = [
  {
    index: '01',
    value: '54',
    title: 'Supervisión e interventoría',
    description:
      'Contratos de interventoría técnica, administrativa y financiera ejecutados en el sector público y privado.',
  },
  {
    index: '02',
    value: '31',
    title: 'Edificaciones institucionales y privadas',
    description:
      'Estudios, diseños, remodelación y construcción de infraestructura residencial, comercial e institucional.',
  },
  {
    index: '03',
    value: '22',
    title: 'Infraestructura vial y saneamiento',
    description:
      'Mejoramiento de vías terciarias en placa huella, pavimentación urbana en concreto y redes sanitarias.',
  },
  {
    index: '04',
    value: '18',
    title: 'Mitigación y protección',
    description:
      'Obras de estabilización en riberas de ríos, muros en gaviones y control preventivo frente a deslizamientos.',
  },
  {
    index: '05',
    value: '15',
    title: 'Escenarios institucionales y deportivos',
    description:
      'Coliseos, pistas de atletismo, parques principales, aulas múltiples y espacios comunitarios seguros.',
  },
];

export const COMPANY_VALUES: CompanyValue[] = [
  {
    index: '01',
    title: 'Compromiso',
    description:
      'Encontrar las mejores soluciones constructivas y técnicas para cada proyecto, acompañando al cliente antes, durante y después de la entrega.',
  },
  {
    index: '02',
    title: 'Responsabilidad',
    description:
      'Velar por el cuidado, orden, seguridad y limpieza de las áreas de trabajo en cada frente de obra y labor de interventoría.',
  },
  {
    index: '03',
    title: 'Respeto',
    description:
      'Amabilidad, comunicación clara, puntualidad y sentido de pertenencia hacia nuestros clientes, aliados y comunidades.',
  },
  {
    index: '04',
    title: 'Profesionalismo',
    description:
      'Mejora continua, capacitación permanente, trabajo en equipo, comunicación asertiva y colaboración propositiva en obra.',
  },
  {
    index: '05',
    title: 'Experiencia al cliente',
    description:
      'Responder de forma eficiente y oportuna a cada requerimiento técnico para convertir planos en espacios durables y funcionales.',
  },
];

export const SPECIALTY_AREAS: SpecialtyArea[] = [
  {
    index: '01',
    title: 'Edificaciones públicas y privadas',
    description:
      'Estudios, diseños arquitectónicos y estructurales, remodelación y construcción residencial, comercial e institucional bajo gerencia integral.',
    countLabel: '31 proyectos ejecutados',
  },
  {
    index: '02',
    title: 'Infraestructura institucional y deportiva',
    description:
      'Ejecución y supervisión técnica de colegios, aulas múltiples, parques urbanos, coliseos y escenarios diseñados para el uso comunitario seguro.',
    countLabel: '15 proyectos ejecutados',
  },
  {
    index: '03',
    title: 'Mitigación, protección y vías',
    description:
      'Obras de estabilización en riberas de ríos, gaviones, drenajes, placa huella y pavimentación urbana para proteger y conectar territorios.',
    countLabel: '40 proyectos viales y de protección',
  },
];

export const PROJECT_DISCIPLINES: readonly ('Todos' | ProjectDiscipline)[] = [
  'Todos',
  'Interventoría',
  'Construcción',
  'Edificaciones',
  'Mitigación y Protección',
] as const;

// 12 obras fotografiadas reales extraídas del brochure institucional (páginas 10–17)
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'casa-campestre-recta-corozal',
    title: 'Casa Campestre — Recta Corozal',
    location: 'San José de Cúcuta · Sector Privado',
    client: 'Proyecto privado llave en mano',
    badge: 'Diseño y Construcción',
    discipline: 'Construcción',
    description:
      'Desarrollo integral desde estudios preliminares, diseño arquitectónico e ingeniería básica hasta la excavación, estructura, piscina, cerramiento y acabados en obra.',
    image: '/images/proyecto-casa-corozal-obra.webp',
    width: 802,
    height: 345,
    alt: 'Fachada en ejecución real de la Casa Campestre en la Recta Corozal construida por INGEPARRA S.A.S.',
    primaryCaption: 'Ejecución real en obra',
    secondaryImage: {
      src: '/images/proyecto-casa-corozal-diseno.webp',
      width: 1024,
      height: 351,
      alt: 'Diseño arquitectónico original de la Casa Campestre en la Recta Corozal desarrollado por el equipo de INGEPARRA S.A.S.',
      caption: 'Diseño arquitectónico propio',
    },
  },
  {
    id: 'parque-barrio-claret',
    title: 'Parque Principal del Barrio Claret',
    location: 'San José de Cúcuta, Norte de Santander',
    client: 'Gobernación de Norte de Santander',
    badge: 'Interventoría',
    discipline: 'Interventoría',
    description:
      'Interventoría técnica para la construcción, adecuación y cubierta del espacio público y cancha múltiple del parque principal del barrio Claret.',
    image: '/images/hero-parque-claret.webp',
    width: 1080,
    height: 845,
    alt: 'Vista aérea del Parque Principal del Barrio Claret en Cúcuta con su cubierta y zonas recreativas terminadas',
  },
  {
    id: 'aula-multiple-ocana',
    title: 'Aula Múltiple — Instituto Técnico Lucio Pabón Núñez',
    location: 'Ocaña, Norte de Santander',
    client: 'Infraestructura educativa institucional',
    badge: 'Construcción',
    discipline: 'Construcción',
    description:
      'Construcción de auditorio y aula múltiple institucional: estructura, mampostería en bloque arquitectónico, cubierta, escenario e iluminación interior.',
    image: '/images/proyecto-aula-ocana-obra.webp',
    width: 865,
    height: 548,
    alt: 'Interior construido del Aula Múltiple del Instituto Técnico Lucio Pabón Núñez en el municipio de Ocaña',
  },
  {
    id: 'proyectos-municipales',
    title: 'Socialización y Supervisión de Proyectos Municipales',
    location: 'Norte de Santander',
    client: 'Acompañamiento técnico en campo',
    badge: 'Interventoría',
    discipline: 'Interventoría',
    description:
      'Presencia directa en obra con levantamiento topográfico, verificación de especificaciones técnicas y socialización comunitaria durante cada frente de trabajo.',
    image: '/images/proyecto-municipales-interventoria.webp',
    width: 581,
    height: 1032,
    alt: 'Ingeniero con chaleco de interventoría realizando verificación topográfica con estación en vía municipal',
  },
  {
    id: 'coliseo-eustorgio-colmenares',
    title: 'Adecuación del Coliseo Eustorgio Colmenares',
    location: 'San José de Cúcuta, Norte de Santander',
    client: 'Gobernación de Norte de Santander',
    badge: 'Interventoría',
    discipline: 'Interventoría',
    description:
      'Interventoría técnica, administrativa y financiera para la modernización integral y adecuación del principal coliseo deportivo de la ciudad.',
    image: '/images/hero-coliseo-colmenares.webp',
    width: 912,
    height: 774,
    alt: 'Fotografía aérea del Coliseo Eustorgio Colmenares en San José de Cúcuta luego de su adecuación',
  },
  {
    id: 'pista-atletismo-centenario',
    title: 'Segunda Etapa Pista de Atletismo Centenario',
    location: 'Barrio Cúcuta 75 · San José de Cúcuta',
    client: 'Gobernación de Norte de Santander',
    badge: 'Interventoría',
    discipline: 'Interventoría',
    description:
      'Supervisión técnica de pista atlética reglamentaria, graderías con cubierta metálica y edificaciones complementarias del complejo deportivo.',
    image: '/images/hero-pista-centenario.webp',
    width: 900,
    height: 673,
    alt: 'Pista sintética de atletismo y graderías del Estadio Centenario en San José de Cúcuta',
  },
  {
    id: 'garita-cerramiento-policia-bogota',
    title: 'Garita de Control y Cerramiento — Sede Policía Barrio Bogotá',
    location: 'San José de Cúcuta, Norte de Santander',
    client: 'Área Metropolitana de Cúcuta',
    badge: 'Construcción',
    discipline: 'Construcción',
    description:
      'Construcción de garita de control de acceso, portón metálico y primera fase del cerramiento perimetral en bloque estructural.',
    image: '/images/proyecto-policia-bogota-garita.webp',
    width: 640,
    height: 371,
    alt: 'Garita de control y cerramiento perimetral construido en la sede policial del barrio Bogotá en Cúcuta',
  },
  {
    id: 'mejoramiento-vias-terciarias',
    title: 'Mejoramiento de Vías Terciarias en Placa Huella',
    location: 'Norte de Santander',
    client: 'Infraestructura vial rural',
    badge: 'Interventoría',
    discipline: 'Interventoría',
    description:
      'Control técnico y seguimiento en campo para la construcción de placa huella en concreto reforzado, cunetas y piedra pegada en vías rurales.',
    image: '/images/proyecto-vias-terciarias.webp',
    width: 863,
    height: 410,
    alt: 'Vía terciaria mejorada con placa huella en concreto y piedra pegada supervisada en Norte de Santander',
  },
  {
    id: 'ronda-hidrica-abrego',
    title: 'Recuperación de Ronda Hídrica en Ábrego',
    location: 'Ábrego, Norte de Santander',
    client: 'Infraestructura de protección ambiental',
    badge: 'Mitigación y Protección',
    discipline: 'Mitigación y Protección',
    description:
      'Canalización y protección de márgenes mediante muros en gaviones de piedra para mitigar erosión y desbordamientos en temporada invernal.',
    image: '/images/proyecto-ronda-hidrica-abrego.webp',
    width: 865,
    height: 408,
    alt: 'Muros en gaviones y canalización en piedra para la recuperación de ronda hídrica en el municipio de Ábrego',
  },
  {
    id: 'pavimentacion-vias-urbanas',
    title: 'Pavimentación de Vías Urbanas en Concreto',
    location: 'Norte de Santander',
    client: 'Infraestructura vial urbana',
    badge: 'Interventoría',
    discipline: 'Interventoría',
    description:
      'Interventoría técnica en pavimentación de calzadas urbanas en concreto rígido, sardineles y control de calidad de mezclas y juntas.',
    image: '/images/proyecto-vias-urbanas.webp',
    width: 640,
    height: 480,
    alt: 'Calzada urbana pavimentada en concreto rígido con sardineles terminados bajo interventoría',
  },
  {
    id: 'dormitorios-policia-metropolitana',
    title: 'Construcción de Dormitorios — Policía Metropolitana',
    location: 'San José de Cúcuta, Norte de Santander',
    client: 'Área Metropolitana de Cúcuta',
    badge: 'Construcción',
    discipline: 'Construcción',
    description:
      'Construcción de módulos habitacionales de dormitorios, corredores cubiertos en madera y mampostería, accesos y obras exteriores.',
    image: '/images/proyecto-dormitorios-policia.webp',
    width: 776,
    height: 440,
    alt: 'Edificación terminada de dormitorios con corredor cubierto para la Policía Metropolitana de Cúcuta',
  },
  {
    id: 'remodelacion-sede-medimas',
    title: 'Remodelación Oficina Sede Administrativa Medimás',
    location: 'San José de Cúcuta · Sector Privado',
    client: 'Medimás — Sede Administrativa Cúcuta',
    badge: 'Edificaciones',
    discipline: 'Edificaciones',
    description:
      'Adecuación arquitectónica, fachada, acabados interiores y actualización funcional de edificio administrativo en zona urbana de Cúcuta.',
    image: '/images/proyecto-medimas-cucuta.webp',
    width: 443,
    height: 281,
    alt: 'Fachada remodelada de la sede administrativa de Medimás en San José de Cúcuta',
  },
  {
    id: 'caseta-porteria-bahia-norgas',
    title: 'Caseta de Portería y Bahía de Parqueos — Norgas',
    location: 'San José de Cúcuta · Sector Privado',
    client: 'Norgas — Infraestructura operativa',
    badge: 'Construcción',
    discipline: 'Construcción',
    description:
      'Construcción de caseta de control vehicular, cerramiento y adecuación de bahía de estacionamiento para operación industrial y de servicio.',
    image: '/images/proyecto-norgas-parqueos.webp',
    width: 795,
    height: 366,
    alt: 'Caseta de portería y bahía de parqueos construida en instalaciones de Norgas en Cúcuta',
  },
];

// Obras y supervisiones adicionales verificadas del portafolio histórico (páginas 18–21 del brochure, sin precios ni códigos burocráticos)
export const EXECUTED_PROJECTS_LEDGER: ExecutedProjectEntry[] = [
  {
    title: 'Mejoramiento y mantenimiento de nueve escuelas rurales (Santo Domingo, Cedral, Mirador, El Silencio, Teherán, Valderrama, Fátima, Violetas y San José)',
    location: 'Gramalote, Norte de Santander',
    client: 'Municipio de Gramalote',
    discipline: 'Interventoría',
    year: '2019',
  },
  {
    title: 'Construcción de la Estación de Policía Trigal del Norte',
    location: 'San José de Cúcuta',
    client: 'Alcaldía de San José de Cúcuta',
    discipline: 'Interventoría',
    year: '2017',
  },
  {
    title: 'Restaurante escolar, baterías sanitarias, mejoramiento de aulas y manejo de aguas lluvias — I.E. Manuel Antonio Rueda Jara',
    location: 'Villa del Rosario, Norte de Santander',
    client: 'Gobernación de Norte de Santander',
    discipline: 'Interventoría',
    year: '2017',
  },
  {
    title: 'Ampliación y remodelación del área de Urgencias del Hospital Local',
    location: 'Los Patios, Norte de Santander',
    client: 'Alcaldía Municipal de Los Patios',
    discipline: 'Interventoría',
    year: '2015–2016',
  },
  {
    title: 'Demolición, adecuación y construcción de la Plazoleta San Pablo',
    location: 'Los Patios, Norte de Santander',
    client: 'Alcaldía Municipal de Los Patios',
    discipline: 'Interventoría',
    year: '2015',
  },
  {
    title: 'Oficinas de atención al público, caseta de vigilancia, Módulo III y depósito de residuos — Sedes Cúcuta y Los Patios',
    location: 'Cúcuta y Los Patios',
    client: 'CORPONOR',
    discipline: 'Interventoría',
    year: '2014–2015',
  },
  {
    title: 'Construcción y adecuación de seis salones comunales (Km 9, Valles del Mirador, Agua Linda, La Cordialidad, Chaparral y La Sabana)',
    location: 'Los Patios, Norte de Santander',
    client: 'Alcaldía Municipal de Los Patios',
    discipline: 'Interventoría',
    year: '2014',
  },
  {
    title: 'Construcción de dormitorios con batería sanitaria — Sede Policía Barrio Bogotá',
    location: 'San José de Cúcuta',
    client: 'Área Metropolitana de Cúcuta',
    discipline: 'Construcción',
    year: '2014',
  },
  {
    title: 'Reparaciones locativas de aulas y baterías sanitarias tras temporada invernal en cuatro instituciones educativas (Aeropuerto, Luis Carlos Galán, Juan Atalaya y Atanasio Girardot)',
    location: 'San José de Cúcuta',
    client: 'UNGRD',
    discipline: 'Mitigación y Protección',
    year: '2013–2014',
  },
  {
    title: 'Reparaciones locativas de aulas y baterías sanitarias tras temporada invernal en tres instituciones educativas (Juana Rangel de Cuéllar, Carlos Toledo Plata y José Prudencio Padilla)',
    location: 'San José de Cúcuta',
    client: 'UNGRD',
    discipline: 'Mitigación y Protección',
    year: '2013–2014',
  },
  {
    title: 'Construcción tercera etapa del Hogar Infantil Manantial',
    location: 'Los Patios, Norte de Santander',
    client: 'Alcaldía Municipal de Los Patios',
    discipline: 'Interventoría',
    year: '2013',
  },
  {
    title: 'Adecuación del Laboratorio Ambiental y Oficina de Control y Vigilancia Ambiental',
    location: 'Los Patios, Norte de Santander',
    client: 'CORPONOR',
    discipline: 'Interventoría',
    year: '2012–2013',
  },
  {
    title: 'Cuatro proyectos de infraestructura escolar, aulas, laboratorios y dotación (Luis Gabriel Castro, Presbítero Álvaro Suárez, Patio Centro N.° 2 e Inst. Técnico Alfonso López)',
    location: 'Villa del Rosario, Los Patios y Ocaña',
    client: 'Gobernación de Norte de Santander',
    discipline: 'Interventoría',
    year: '2011–2012',
  },
  {
    title: 'Mantenimiento de placa de archivo documental y construcción de rampa de accesibilidad — Secretaría de Educación Departamental',
    location: 'San José de Cúcuta',
    client: 'Gobernación de Norte de Santander',
    discipline: 'Edificaciones',
    year: '2011',
  },
  {
    title: 'Construcción de seis aulas, batería sanitaria y dotación escolar — I.E. Francisco de Paula Santander',
    location: 'El Zulia, Norte de Santander',
    client: 'Gobernación de Norte de Santander',
    discipline: 'Interventoría',
    year: '2010',
  },
  {
    title: 'Construcción de cubierta en patio múltiple — Instituto Técnico Municipal',
    location: 'Los Patios, Norte de Santander',
    client: 'Gobernación de Norte de Santander',
    discipline: 'Construcción',
    year: '2010',
  },
  {
    title: 'Construcción de quince unidades sanitarias rurales',
    location: 'Herrán, Norte de Santander',
    client: 'CORPONOR',
    discipline: 'Construcción',
    year: '2010',
  },
  {
    title: 'Reposición de nueve aulas y construcción de cinco aulas, baterías sanitarias y laboratorio — Institución Rural La Garita',
    location: 'Los Patios, Norte de Santander',
    client: 'Gobernación de Norte de Santander',
    discipline: 'Interventoría',
    year: '2009–2010',
  },
  {
    title: 'Remodelación y adecuación de portería y oficina de atención — Secretaría de Educación Departamental',
    location: 'San José de Cúcuta',
    client: 'Gobernación de Norte de Santander',
    discipline: 'Edificaciones',
    year: '2009–2010',
  },
  {
    title: 'Mejoramiento de infraestructura sanitaria — Centro Docente La Garita (sedes Los Vados y La Garita)',
    location: 'Los Patios, Norte de Santander',
    client: 'Alcaldía de Los Patios',
    discipline: 'Edificaciones',
    year: '2005–2006',
  },
  {
    title: 'Segunda etapa de aulas Facultad de Ciencias de la Salud y pisos I y II del Edificio de Laboratorios Térreos Bloque B',
    location: 'San José de Cúcuta',
    client: 'Universidad Francisco de Paula Santander',
    discipline: 'Edificaciones',
    year: '2005',
  },
  {
    title: 'Demolición y adecuación de aulas y batería sanitaria — Escuela La Sabana',
    location: 'Los Patios, Norte de Santander',
    client: 'Alcaldía de Los Patios',
    discipline: 'Construcción',
    year: '2005',
  },
  {
    title: 'Construcción de cerramiento perimetral del Coliseo Cubierto Municipal',
    location: 'Los Patios, Norte de Santander',
    client: 'Alcaldía de Los Patios',
    discipline: 'Construcción',
    year: '2005',
  },
  {
    title: 'Construcción del segundo y tercer piso del Edificio Laboratorios Térreos Bloque B',
    location: 'San José de Cúcuta',
    client: 'Universidad Francisco de Paula Santander',
    discipline: 'Edificaciones',
    year: '2003',
  },
  {
    title: 'Construcción del primer y segundo piso del Edificio Laboratorios Térreos Bloque B',
    location: 'San José de Cúcuta',
    client: 'Universidad Francisco de Paula Santander',
    discipline: 'Edificaciones',
    year: '2002–2003',
  },
];
