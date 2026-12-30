/**
 * Configuration centrale du portfolio.
 *
 * Toute valeur à `null` est une information NON ENCORE FOURNIE :
 * l'interface masque alors proprement l'élément correspondant
 * (pas de lien cassé, pas d'image cassée). Remplacez simplement `null`
 * par la vraie valeur lorsque vous l'avez.
 */
export const site = {
  name: 'Simon DUCHANAUD',
  monogram: 'SD',

  // Intitulé et accroche, traduits.
  title: {
    fr: 'Cybersécurité, SOC & Réseau',
    en: 'Cybersecurity, SOC & Networks',
    es: 'Ciberseguridad, SOC y Redes',
  },
  tagline: {
    fr: 'Mon objectif : apprendre, expérimenter et contribuer à un monde numérique plus sûr.',
    en: 'My goal: to learn, experiment and help build a safer digital world.',
    es: 'Mi objetivo: aprender, experimentar y contribuir a un mundo digital más seguro.',
  },

  // Coordonnées. Laisser `null` si non disponible.
  email: 'sduchanaud@guardiaschool.fr',
  social: {
    linkedin: 'https://www.linkedin.com/in/simon-duchanaud',
    github: 'https://github.com/Stims-cmd',
    malt: 'https://www.malt.fr/profile/simonduchanaud',
  },

  // CV — déposer le PDF dans public/assets/cv/ puis renseigner le chemin
  // relatif, ex. 'assets/cv/CV-Simon-Duchanaud.pdf'. Respecter la casse exacte.
  // Un CV par langue est possible : file: { fr: '…-fr.pdf', en: '…-en.pdf', es: '…-es.pdf' }
  // (une langue sans CV utilise la version française).
  cv: {
    file: 'assets/cv/CV-Simon-Duchanaud.pdf',
  },

  // Portrait — déposer l'image dans public/assets/profile/ puis renseigner,
  // ex. 'assets/profile/portrait.webp'. Si `null`, un visuel abstrait est affiché.
  portrait: {
    file: 'assets/profile/portrait.webp',
    alt: {
      fr: 'Portrait de Simon DUCHANAUD',
      en: 'Portrait of Simon DUCHANAUD',
      es: 'Retrato de Simon DUCHANAUD',
    },
  },

  // Langue par défaut et langues disponibles (doivent exister dans src/translations/).
  // Au premier passage, la langue du navigateur est utilisée si elle est
  // disponible (sinon la langue par défaut). Le choix du visiteur est ensuite
  // mémorisé. Un lien peut forcer une langue : …/MyCyberPortfolio/?lang=en
  defaultLanguage: 'fr',
  languages: ['fr', 'en', 'es'],
  detectBrowserLanguage: true,

  // Recherche d'alternance.
  availability: {
    open: true, // passer à false pour masquer l'encart
    headline: {
      fr: 'Recherche d’alternance en cybersécurité',
      en: 'Seeking a cybersecurity work-study position',
      es: 'Busco contrato de alternancia en ciberseguridad',
    },
    startDate: '2027-09', // AAAA-MM, formaté selon la langue à l'affichage
    rhythm: {
      fr: '2 semaines en entreprise / 1 semaine à l’école',
      en: '2 weeks at the company / 1 week at school',
      es: '2 semanas en la empresa / 1 semana en la escuela',
    },
  },
};
