export type InsuranceTypeId =
  | 'vehicular'
  | 'vida'
  | 'gmm'
  | 'hogar'
  | 'empadronamiento'
  | 'tramites';

export type CoverageCategory = 'all' | 'seguros' | 'gestoria';

export interface CoveragePlan {
  id: InsuranceTypeId;
  title: string;
  tagline: string;
  category: Exclude<CoverageCategory, 'all'>;
  categoryLabel: string;
  highlight?: string;
  benefits: string[];
  icon: 'car' | 'heart' | 'shield' | 'home' | 'document' | 'check-car';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  brandName: 'MP Seguros',
  advisorName: 'Piter Pacheco',
  advisorInitials: 'PP',
  advisorRole: 'Asesor de Seguros y Gestoría Vehicular',
  category: 'Agencia de seguros y gestoría vehicular',
  city: 'Los Mochis, Sinaloa',
  officeTitle: 'Oficina en Los Mochis',
  phoneDisplay: '668 232 3267',
  phoneHref: 'tel:+526682323267',
  whatsappHref:
    'https://wa.me/526682323267?text=Hola%20Piter%2C%20me%20interesa%20agendar%20una%20llamada%20con%20MP%20Seguros.',
  mapsHref:
    'https://www.google.com.mx/maps/place/MP+SEGUROS/@25.7703521,-109.0029728,17z/data=!4m6!3m5!1s0x86ba254df7994529:0x9465f05e54d8df45!8m2!3d25.7706925!4d-109.001452!16s%2Fg%2F11p1bwkfz6',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=25.7706925,-109.001452+(MP+SEGUROS)&ll=25.7706925,-109.001452&z=17&ie=UTF8&output=embed',
  addressShort:
    'Jesús González Ortega 1 L 6, esq. Av. Santos Degollado, Montebello Residencial, C.P. 81293, Los Mochis, Sin.',
  addressReference:
    'Ubicados a un lado de Tortas y Tortas, sobre Av. Santos Degollado esquina con Jesús González Ortega.',
  hoursWeekdays: 'Lunes a viernes · 09:00 a 18:00 hrs',
  hoursSaturday: 'Sábado · 09:00 a 14:00 hrs',
  hoursSunday: 'Domingo · Cerrado',
  rating: '5.0',
  amenities: [
    'Estacionamiento propio sin costo',
    'Estacionamiento gratuito en lote y calle',
    'Atención presencial, telefónica y por WhatsApp',
  ],
} as const;

export const PARTNER_INSURERS: readonly string[] = [
  'Quálitas',
  'GNP Seguros',
  'AXA',
  'Chubb',
  'MAPFRE',
  'HDI Seguros',
  'Afirme',
  'Allianz',
];

export const COVERAGE_PLANS: readonly CoveragePlan[] = [
  {
    id: 'vehicular',
    title: 'Seguros Vehiculares',
    tagline:
      'Respaldo integral para autos particulares, camionetas y unidades de trabajo con coberturas adaptadas a tu uso diario.',
    category: 'seguros',
    categoryLabel: 'Seguros',
    highlight: 'Especialidad',
    benefits: [
      'Cobertura amplia, limitada o responsabilidad civil con deducibles claros',
      'Asistencia vial, servicio de grúa y gastos médicos a ocupantes',
      'Acompañamiento directo en siniestros, endosos y renovaciones',
    ],
    icon: 'car',
  },
  {
    id: 'vida',
    title: 'Seguros de Vida',
    tagline:
      'Planeación financiera diseñada para garantizar la estabilidad y tranquilidad económica de tu familia.',
    category: 'seguros',
    categoryLabel: 'Seguros',
    benefits: [
      'Protección por fallecimiento e invalidez total y permanente',
      'Alternativas flexibles de ahorro y protección patrimonial',
      'Planes estructurados según tu etapa de vida y presupuesto',
    ],
    icon: 'shield',
  },
  {
    id: 'gmm',
    title: 'Gastos Médicos Mayores',
    tagline:
      'Acceso a atención hospitalaria privada y especialistas de alto nivel sin comprometer tu patrimonio.',
    category: 'seguros',
    categoryLabel: 'Seguros',
    highlight: 'Alta demanda',
    benefits: [
      'Amplia red hospitalaria y cobertura ante emergencias y cirugías',
      'Configuración inteligente de deducible y coaseguro',
      'Asesoría en trámites hospitalarios, programación y reembolsos',
    ],
    icon: 'heart',
  },
  {
    id: 'hogar',
    title: 'Seguro de Hogar',
    tagline:
      'Protección integral para tu vivienda y tus bienes frente a incendios, fenómenos naturales, robo o daños a terceros.',
    category: 'seguros',
    categoryLabel: 'Seguros',
    benefits: [
      'Respaldo estructural del inmueble y cobertura de contenidos',
      'Protección para equipo electrónico y responsabilidad civil familiar',
      'Asistencia domiciliaria en plomería, cerrajería y electricidad',
    ],
    icon: 'home',
  },
  {
    id: 'empadronamiento',
    title: 'Empadronamiento Vehicular',
    tagline:
      'Gestión ordenada y transparente para mantener tu vehículo debidamente registrado y sin contratiempos.',
    category: 'gestoria',
    categoryLabel: 'Gestoría Vehicular',
    highlight: 'Gestión local',
    benefits: [
      'Revisión previa de requisitos y validación documental',
      'Seguimiento puntual para evitar filas y vueltas innecesarias',
      'Atención personalizada en nuestra oficina en Los Mochis',
    ],
    icon: 'check-car',
  },
  {
    id: 'tramites',
    title: 'Trámites Vehiculares',
    tagline:
      'Gestoría vehicular profesional para resolver altas, bajas, cambios de propietario y documentación en regla.',
    category: 'gestoria',
    categoryLabel: 'Gestoría Vehicular',
    benefits: [
      'Altas, bajas, cambios de propietario y actualización de pagos',
      'Verificación de estatus y acompañamiento paso a paso',
      'Ahorro de tiempo con trato directo, ágil y confiable',
    ],
    icon: 'document',
  },
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Escuchamos tu caso',
    description:
      'En una breve llamada o visita a nuestra oficina en Los Mochis analizamos qué necesitas asegurar o qué trámite vehicular deseas resolver.',
  },
  {
    number: '02',
    title: 'Evaluamos las mejores alternativas',
    description:
      'Comparamos coberturas, deducibles y condiciones en aseguradoras líderes —o validamos tus requisitos de gestoría— con total transparencia.',
  },
  {
    number: '03',
    title: 'Acompañamiento continuo',
    description:
      'Emitimos tu póliza o damos seguimiento a tu trámite con trato directo de Piter Pacheco, manteniéndonos disponibles ante cualquier imprevisto.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: '¿Dónde se encuentra la oficina en Los Mochis?',
    answer:
      'Nos ubicamos en Jesús González Ortega 1 L 6, esquina con Av. Santos Degollado, Col. Montebello Residencial (a un lado de Tortas y Tortas), C.P. 81293, Los Mochis, Sinaloa. Contamos con estacionamiento propio sin costo.',
  },
  {
    question: '¿Cuál es el horario de atención?',
    answer:
      'Atendemos de lunes a viernes de 09:00 a 18:00 hrs y sábados de 09:00 a 14:00 hrs (domingos cerrado). También puedes agendar una llamada personalizada desde esta página en el horario que mejor se adapte a ti.',
  },
  {
    question: '¿Qué servicios ofrece MP Seguros?',
    answer:
      'Ofrecemos seguros vehiculares, seguros de vida, gastos médicos mayores y seguro de hogar, además de gestoría especializada en empadronamiento y trámites vehiculares.',
  },
  {
    question: '¿Puedo recibir asesoría telefónica o por WhatsApp antes de acudir?',
    answer:
      'Sí. Puedes agendar tu llamada personalizada aquí mismo o comunicarte directamente al 668 232 3267 para revisar requisitos, coberturas y opciones sin compromiso.',
  },
  {
    question: '¿Pueden revisar una póliza que ya tengo contratada?',
    answer:
      'Con gusto. Evaluamos tu póliza vigente para confirmar que tus coberturas y deducibles sean adecuados y orientarte sobre posibles mejoras antes de tu renovación.',
  },
];
