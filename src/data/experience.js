/**
 * Formation et parcours (timeline), du plus récent au plus ancien (tri automatique).
 * Source : CV de Simon DUCHANAUD.
 *
 * Modèle d'une entrée :
 * {
 *   id: 'identifiant-stable',
 *   type: 'education',               // 'education' | 'experience' | 'achievement' (compétition, distinction)
 *   title: { fr, en, es },           // diplôme ou poste
 *   organization: 'Nom de l’établissement ou de l’entreprise',
 *   location: 'Ville',               // facultatif
 *   start: '2025-09',                // AAAA-MM, ou AAAA si le mois n'est pas connu
 *   end: null,                       // AAAA-MM ou AAAA ; null = en cours ; = start pour un seul mois
 *   description: { fr, en, es },     // facultatif
 *   highlights: [{ fr, en, es }],    // facultatif : réalisations (liste à puces)
 *   review: {                        // facultatif : avis reçu, cité mot pour mot (avec l'accord de son auteur)
 *     quote: { fr, en, es },         // original en français ; en / es = traductions, signalées comme telles
 *     author: { fr, en, es },        // fonction de l'auteur
 *     source: '5/5 · Malt', url: 'https://...',
 *   },
 *   modules: [{ fr, en, es }],       // facultatif : modules de cours (liste repliable)
 * }
 */
import { site } from '../config/site.js';

export const experience = [
  {
    id: 'guardia-bachelor',
    type: 'education',
    title: {
      fr: 'Bachelor Informatique & Cybersécurité',
      en: 'Bachelor in Computer Science & Cybersecurity',
      es: 'Bachelor en Informática y Ciberseguridad',
    },
    organization: 'Guardia CS',
    location: 'Lyon',
    start: '2025',
    end: '2028',
    description: {
      fr: 'Formation fondée sur la pédagogie par projet.',
      en: 'Project-based learning programme.',
      es: 'Formación basada en la pedagogía por proyectos.',
    },
  },
  {
    id: 'ens-lyon-freelance-rssi',
    type: 'experience',
    title: {
      fr: 'Prestataire freelance RSSI',
      en: 'Freelance CISO contractor',
      es: 'Consultor freelance RSSI (responsable de seguridad)',
    },
    organization: 'École Normale Supérieure de Lyon',
    location: 'Lyon',
    start: '2026-09',
    end: '2026-09',
    description: {
      fr: 'Mission d’un mois.',
      en: 'One-month assignment.',
      es: 'Misión de un mes.',
    },
    highlights: [
      {
        fr: 'Workflow Shuffle : adresses IP et e-mails issus de MISP comparés aux alertes Graylog',
        en: 'Shuffle workflow: IP addresses and emails from MISP matched against Graylog alerts',
        es: 'Workflow de Shuffle: direcciones IP y correos de MISP comparados con las alertas de Graylog',
      },
      {
        fr: 'Production de logs enrichis en cas de correspondance',
        en: 'Enriched logs produced whenever a match is found',
        es: 'Generación de logs enriquecidos en caso de coincidencia',
      },
      {
        fr: 'Normalisation de règles Graylog au format ECS',
        en: 'Graylog rules normalised to the ECS format',
        es: 'Normalización de reglas de Graylog al formato ECS',
      },
    ],
    review: {
      quote: {
        fr: 'Simon Duchanaud a été brillant, travail de grande qualité, et en autonomie.',
        en: 'Simon Duchanaud was brilliant: high-quality work, done independently.',
        es: 'Simon Duchanaud estuvo brillante: un trabajo de gran calidad y realizado con autonomía.',
      },
      author: {
        fr: 'RSSI, École Normale Supérieure de Lyon',
        en: 'CISO, École Normale Supérieure de Lyon',
        es: 'RSSI (responsable de seguridad), École Normale Supérieure de Lyon',
      },
      source: '5/5 · Malt',
      url: site.social.malt,
    },
  },
  {
    id: 'ens-lyon-stage-rssi',
    type: 'experience',
    title: {
      fr: 'Stage auprès d’un RSSI',
      en: 'Internship alongside a CISO',
      es: 'Prácticas junto a un RSSI (responsable de seguridad)',
    },
    organization: 'École Normale Supérieure de Lyon',
    location: 'Lyon',
    start: '2026-05',
    end: '2026-07',
    description: {
      fr: 'Stage de deux mois, en 1re année de Bachelor.',
      en: 'Two-month internship, during the 1st year of my Bachelor’s.',
      es: 'Prácticas de dos meses, durante el 1.er año del Bachelor.',
    },
    highlights: [
      {
        fr: 'Normalisation et documentation des règles Graylog (avant / après)',
        en: 'Normalisation and documentation of Graylog rules (before / after)',
        es: 'Normalización y documentación de las reglas de Graylog (antes / después)',
      },
      {
        fr: 'Outil d’analyse de logs assisté par IA pour la rédaction de rapports forensic (Qwen 72B via Ollama, en local)',
        en: 'AI-assisted log analysis tool for writing forensic reports (Qwen 72B via Ollama, run locally)',
        es: 'Herramienta de análisis de logs asistida por IA para redactar informes forenses (Qwen 72B con Ollama, en local)',
      },
      {
        fr: 'Sensibilisation à la cybersécurité auprès d’utilisateurs du système d’information',
        en: 'Cybersecurity awareness sessions for information system users',
        es: 'Sensibilización en ciberseguridad para usuarios del sistema de información',
      },
    ],
  },
  {
    id: 'algosecure-stage',
    type: 'experience',
    title: {
      fr: 'Stage Analyste & Développeur Cybersécurité',
      en: 'Cybersecurity Analyst & Developer internship',
      es: 'Prácticas de analista y desarrollador de ciberseguridad',
    },
    organization: 'Algosecure',
    location: 'Villeurbanne',
    start: '2024-07',
    end: '2024-07',
    description: {
      fr: 'Stage volontaire de deux semaines.',
      en: 'Two-week voluntary internship.',
      es: 'Prácticas voluntarias de dos semanas.',
    },
    highlights: [
      {
        fr: 'CTF de recrutement professionnel (pentest web)',
        en: 'Professional recruitment CTF (web pentesting)',
        es: 'CTF de selección profesional (pentest web)',
      },
      {
        fr: 'Développement d’un plugin Python',
        en: 'Development of a Python plugin',
        es: 'Desarrollo de un plugin en Python',
      },
    ],
  },
  {
    id: 'csaw-2024',
    type: 'achievement',
    title: {
      fr: 'Compétition de cybersécurité CSAW’24 Europe',
      en: 'CSAW’24 Europe cybersecurity competition',
      es: 'Competición de ciberseguridad CSAW’24 Europe',
    },
    organization: 'CSAW Europe',
    start: '2024',
    end: '2024',
    description: {
      fr: 'Classé 15ᵉ sur 890 lors des qualifications. La CSAW Europe (Cyber Security Awareness Week) est un grand concours européen de cybersécurité pour étudiants, organisé chaque année à Valence par l’école d’ingénieurs Grenoble INP - Esisar.',
      en: 'Ranked 15th out of 890 in the qualifying round. CSAW Europe (Cyber Security Awareness Week) is a major European cybersecurity competition for students, held every year in Valence, France, by the Grenoble INP - Esisar engineering school.',
      es: 'Clasificado en el puesto 15 de 890 en la fase de clasificación. La CSAW Europe (Cyber Security Awareness Week) es un gran concurso europeo de ciberseguridad para estudiantes, organizado cada año en Valence (Francia) por la escuela de ingeniería Grenoble INP - Esisar.',
    },
  },
  {
    id: 'lycee-galilee-bac',
    type: 'education',
    title: {
      fr: 'Baccalauréat STI2D — spécialité SIN',
      en: 'French technology baccalaureate (STI2D) — Information Systems & Digital',
      es: 'Bachillerato tecnológico STI2D — especialidad SIN',
    },
    organization: 'Lycée Galilée',
    location: 'Vienne',
    start: '2022',
    end: '2025',
    description: {
      fr: 'Systèmes d’Information et Numérique. Mention Assez Bien.',
      en: 'Information Systems and Digital Technology. Passed with honours (mention Assez Bien).',
      es: 'Sistemas de Información y Digital. Aprobado con mención « Assez Bien » (notable).',
    },
  },
];
