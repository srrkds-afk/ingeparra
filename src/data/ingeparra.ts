export interface HeroFolio {
  id: string;
  index: string;
  badge: string;
  workTitle: string;
  location: string;
  contractRef: string;
  entity: string;
  scopeLabel: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface BrochureMetric {
  value: string;
  label: string;
}

export interface DirectoryItem {
  category: 'Obras' | 'Interventoría' | 'Servicios' | 'Experiencia RUP' | 'Nosotros';
  title: string;
  detail: string;
  meta: string;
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
    'Firma especializada en interventoría técnica, diseño desde ingeniería básica y construcción llave en mano de infraestructura civil, eléctrica y mecánica para el sector público y privado.',
} as const;

export const HERO_FOLIOS: HeroFolio[] = [
  {
    id: 'coliseo-colmenares',
    index: '01',
    badge: 'Destacado · Interventoría',
    workTitle: 'Adecuación del Coliseo Eustorgio Colmenares',
    location: 'San José de Cúcuta, Norte de Santander',
    contractRef: 'RUP 006 · Contrato 1686 de 2010',
    entity: 'Gobernación de Norte de Santander',
    scopeLabel: 'Infraestructura deportiva',
    image: '/images/hero-coliseo-colmenares.webp',
    width: 912,
    height: 774,
    alt: 'Vista aérea de la adecuación del Coliseo Eustorgio Colmenares en San José de Cúcuta, obra con interventoría de INGEPARRA S.A.S.',
  },
  {
    id: 'parque-claret',
    index: '02',
    badge: 'Destacado · Espacio Público',
    workTitle: 'Parque Principal del Barrio Claret',
    location: 'San José de Cúcuta, Norte de Santander',
    contractRef: 'RUP 069 · Contrato 1393 de 2018',
    entity: 'Gobernación de Norte de Santander',
    scopeLabel: 'Espacio público urbano',
    image: '/images/hero-parque-claret.webp',
    width: 1080,
    height: 845,
    alt: 'Fotografía aérea de la construcción y adecuación del Parque Principal del Barrio Claret en Cúcuta bajo interventoría técnica',
  },
  {
    id: 'pista-centenario',
    index: '03',
    badge: 'Destacado · Deportivo',
    workTitle: 'II Etapa Estadio de Atletismo Centenario',
    location: 'Barrio Cúcuta 75 · San José de Cúcuta',
    contractRef: 'RUP 007 · Contrato 1688 de 2011',
    entity: 'Gobernación de Norte de Santander',
    scopeLabel: 'Escenario de atletismo',
    image: '/images/hero-pista-centenario.webp',
    width: 900,
    height: 673,
    alt: 'Pista atlética y gradería de la segunda etapa del Estadio de Atletismo Centenario en Cúcuta supervisada por INGEPARRA S.A.S.',
  },
];

// Exact verified figures from Brochure Page 8
export const BROCHURE_METRICS: BrochureMetric[] = [
  { value: '54', label: 'Contratos de supervisión e interventoría' },
  { value: '31', label: 'Edificaciones institucionales' },
  { value: '22', label: 'Infraestructura vial y saneamiento' },
  { value: '18', label: 'Mitigación y protección' },
  { value: '15', label: 'Proyectos institucionales y deportivos' },
];

export const NAV_ITEMS = [
  { label: 'Obras', filter: 'Obras' },
  { label: 'Interventoría', filter: 'Interventoría' },
  { label: 'Servicios', filter: 'Servicios' },
  { label: 'Experiencia', filter: 'Experiencia RUP' },
  { label: 'Nosotros', filter: 'Nosotros' },
] as const;

export const DIRECTORY_ITEMS: DirectoryItem[] = [
  {
    category: 'Interventoría',
    title: 'Adecuación del Coliseo Eustorgio Colmenares',
    detail: 'Interventoría técnica, administrativa y financiera · Gobernación Norte de Santander.',
    meta: 'RUP 006 · Cúcuta',
  },
  {
    category: 'Interventoría',
    title: 'II Etapa Estadio de Atletismo Centenario',
    detail: 'Interventoría técnica, administrativa y financiera · Barrio Cúcuta 75.',
    meta: 'RUP 007 · Cúcuta',
  },
  {
    category: 'Interventoría',
    title: 'Parque Principal del Barrio Claret',
    detail: 'Interventoría para adecuación y remodelación del parque principal en Cúcuta.',
    meta: 'RUP 069 · Cúcuta',
  },
  {
    category: 'Obras',
    title: 'Estudios, diseños y construcción Casa Campestre Recta Corozal',
    detail: 'Proyecto residencial integral llave en mano desde diseño arquitectónico hasta ejecución.',
    meta: 'Cúcuta · Sector Privado',
  },
  {
    category: 'Obras',
    title: 'Aula Múltiple Instituto Técnico Lucio Pabón Núñez',
    detail: 'Construcción de infraestructura educativa institucional en el municipio de Ocaña.',
    meta: 'Ocaña · Norte de Santander',
  },
  {
    category: 'Obras',
    title: 'Dormitorios y Garita de Control — Policía Metropolitana de Cúcuta',
    detail: 'Construcción de dormitorios, garita de control y cerramiento en sede Barrio Bogotá.',
    meta: 'Área Metropolitana de Cúcuta',
  },
  {
    category: 'Servicios',
    title: 'Infraestructura de Edificaciones Públicas y Privadas',
    detail: 'Estudios, diseños, remodelación y construcción residencial, comercial e institucional.',
    meta: '31 Proyectos ejecutados',
  },
  {
    category: 'Servicios',
    title: 'Infraestructura Institucional y Deportiva',
    detail: 'Espacios seguros para población escolar y escenarios adecuados para la práctica deportiva.',
    meta: '15 Proyectos ejecutados',
  },
  {
    category: 'Servicios',
    title: 'Infraestructura de Mitigación y Protección',
    detail: 'Supervisión e interventoría de obras en riberas de ríos para prevención de desplazamientos.',
    meta: '18 Proyectos ejecutados',
  },
  {
    category: 'Experiencia RUP',
    title: 'Estación de Policía Trigal del Norte',
    detail: 'Interventoría técnica, administrativa y financiera · Alcaldía de San José de Cúcuta.',
    meta: 'RUP 066 · Cúcuta',
  },
  {
    category: 'Experiencia RUP',
    title: '4 Proyectos de Infraestructura Escolar (Villa del Rosario, Los Patios, Ocaña)',
    detail: 'Interventoría técnica, administrativa y financiera para Gobernación Norte de Santander.',
    meta: 'RUP 004 · Norte de Santander',
  },
  {
    category: 'Experiencia RUP',
    title: 'Edificio Laboratorios Térreos Bloque B — UFPS',
    detail: 'Construcción de pisos I, II y III y aulas Facultad de Ciencias de la Salud.',
    meta: 'RUP 018–021 · UFPS Cúcuta',
  },
  {
    category: 'Nosotros',
    title: 'Dirección Técnica — Ing. Lidia Shirley Parra García',
    detail: 'Ingeniera Civil, Esp. Gerencia en Proyectos, Esp. Riesgos Laborales y SST (Lic. MinSalud).',
    meta: '20+ Años de trayectoria',
  },
  {
    category: 'Nosotros',
    title: 'Sede Corporativa y Contacto Directo',
    detail: 'Av. 9E N° 6N-59, Urb. Ceiba II, San José de Cúcuta · ing.interpar@hotmail.com',
    meta: 'Cúcuta · Norte de Santander',
  },
];
