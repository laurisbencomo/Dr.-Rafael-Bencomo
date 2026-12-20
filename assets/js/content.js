/**
 * Datos verificados del proyecto (fuente única: MEMORY.md).
 * Sin textos inventados ni suposiciones.
 */
export const DOCTOR = {
  name: 'Dr. Rafael Bencomo',
  title: 'Médico ginecólogo-obstetra',
  specialty: 'Ginecología y Obstetricia',
  experienceYears: 33,
  motto: 'Prevenir es salud',
  rif: 'V-057932364',
  education: [
    {
      step: '01',
      stage: 'Pregrado',
      institution: 'Universidad de Los Andes (ULA), extensión Valera',
    },
    {
      step: '02',
      stage: 'Especialización',
      institution: 'IVSS Clínica Maternidad Santa Ana',
    },
  ],
  location: {
    city: 'Guatire',
    state: 'Edo. Miranda, Venezuela',
    building: 'Edificio Oficentro El Ruedo',
    fullAddress:
      'Av. Miranda, sector 4 Esquinas, Edificio Oficentro El Ruedo, Piso 1, Consultorio 1-5, Guatire, Edo. Miranda, Venezuela.',
    shortAddress: 'Oficentro El Ruedo, Piso 1, Consultorio 1-5, Guatire',
    // ⏳ Provisional por dirección/sector cercano hasta recibir enlace exacto del cliente
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Av.+Miranda,+sector+4+Esquinas,+Guatire,+Miranda,+Venezuela&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Edificio+Oficentro+El+Ruedo+Av+Miranda+4+Esquinas+Guatire+Venezuela',
  },
  schedule: {
    days: [1, 2, 4], // 1 = lunes, 2 = martes, 4 = jueves (0 = domingo)
    openHour: 8,
    closeHour: 12,
    timeZone: 'America/Caracas',
    summary: 'Lunes, martes y jueves de 8:00 am a 12:00 pm',
    modality: 'Por orden de llegada, sin cita previa',
  },
  contact: {
    whatsappDisplay: '0424 2658267',
    whatsappNumber: '584242658267',
    whatsappBaseUrl: 'https://wa.me/584242658267',
    instagramHandle: '@dr.rafaelbencomo',
    instagramUrl: 'https://www.instagram.com/dr.rafaelbencomo/',
    email: 'dr.bencomorafael@gmail.com',
  },
};

/**
 * Áreas de atención y estudios (se consumirán en Fase 2).
 * Transcritos literalmente de MEMORY.md §3.
 */
export const AREAS = {
  ginecologia: {
    label: 'Ginecología',
    situations: [
      {
        id: 'adolescentes',
        title: 'Adolescentes',
        items: [
          'Desarrollo puberal',
          'Primera menstruación',
          'Irregularidades del ciclo',
        ],
        waPrompt:
          'Hola, quisiera información para una consulta de ginecología para adolescente.',
      },
      {
        id: 'edad-fertil',
        title: 'Mujeres en edad fértil',
        items: ['Chequeos preventivos anuales'],
        waPrompt:
          'Hola, quisiera información para un chequeo ginecológico preventivo anual.',
      },
      {
        id: 'diagnostico-tratamiento',
        title: 'Diagnóstico y tratamiento',
        items: [
          'Infecciones vaginales o ITS',
          'Dolor pélvico',
          'SOP',
          'Endometriosis',
          'Miomas',
          'Trastornos hormonales',
          'Fertilidad',
        ],
        waPrompt:
          'Hola, quisiera información para una consulta de diagnóstico y tratamiento ginecológico.',
      },
      {
        id: 'climaterio-postmenopausia',
        title: 'Climaterio y postmenopausia',
        items: [
          'Sofocos',
          'Resequedad vaginal',
          'Vigilancia mamaria',
          'Suelo pélvico / incontinencia urinaria',
        ],
        waPrompt:
          'Hola, quisiera información para una consulta de climaterio y postmenopausia.',
      },
    ],
  },
  obstetricia: {
    label: 'Obstetricia',
    situations: [
      {
        id: 'preconcepcional',
        title: 'Consulta preconcepcional',
        items: [
          'Evaluación previa',
          'Suplementación',
          'Reducción de riesgos',
        ],
        waPrompt:
          'Hola, quisiera información para una consulta preconcepcional.',
      },
      {
        id: 'control-prenatal',
        title: 'Control prenatal',
        items: [
          'Bajo y alto riesgo',
          'Monitoreo materno-fetal con ecografía y análisis',
        ],
        waPrompt:
          'Hola, quisiera información para consulta de control prenatal.',
      },
      {
        id: 'partos-puerperio-lactancia',
        title: 'Atención de partos, puerperio y lactancia',
        items: [
          'Atención de partos (natural o cesárea)',
          'Puerperio',
          'Lactancia',
        ],
        waPrompt:
          'Hola, quisiera información sobre atención de partos, puerperio y lactancia.',
      },
    ],
  },
};

export const STUDIES = [
  {
    name: 'Ecografía básica',
    description: 'Evaluación por ultrasonido para control ginecológico y monitoreo obstétrico.',
    image: 'estudio-ecografia',
    alt: 'Equipo de ecografía del consultorio del Dr. Rafael Bencomo',
  },
  {
    name: 'Citología',
    description: 'Estudio preventivo del cuello uterino para detección temprana de alteraciones.',
    image: 'estudio-citologia',
    alt: 'Microscopio y láminas clínicas para estudio de citología',
  },
  {
    name: 'Biopsia cervical y de endometrio',
    description: 'Toma de muestra de tejido para un diagnóstico ginecológico preciso.',
    image: 'estudio-biopsia',
    alt: 'Material diagnóstico estéril para biopsia cervical y de endometrio',
  },
  {
    name: 'Tipificación de VPH',
    description: 'Prueba diagnóstica para identificar y clasificar el virus del papiloma humano.',
    image: 'estudio-vph',
    alt: 'Laboratorio diagnóstico para tipificación de VPH',
  },
  {
    name: 'Resolución quirúrgica y hospitalaria',
    description: 'Atención de procedimientos quirúrgicos ginecológicos y obstétricos en clínica.',
    image: 'estudio-quirurgica',
    alt: 'Quirófano moderno para resolución quirúrgica y hospitalaria',
  },
];
