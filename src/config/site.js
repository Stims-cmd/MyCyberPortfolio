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
    fr: 'Étudiant en cybersécurité',
    en: 'Cybersecurity student',
    es: 'Estudiante de ciberseguridad',
  },
  // PLACEHOLDER — accroche provisoire, à remplacer par le texte définitif.
  tagline: {
    fr: '[Accroche provisoire] Une courte phrase qui présente votre approche de la cybersécurité.',
    en: '[Placeholder tagline] A short sentence describing your approach to cybersecurity.',
    es: '[Frase provisional] Una frase breve que presente su enfoque de la ciberseguridad.',
  },

  // Coordonnées — À FOURNIR. Ne pas inventer.
  email: null, // ex. 'prenom.nom@exemple.fr'
  social: {
    linkedin: null, // ex. 'https://www.linkedin.com/in/votre-profil/'
    github: null, // ex. 'https://github.com/votre-compte'
  },

  // CV — déposer le PDF dans public/assets/cv/ puis renseigner le chemin
  // relatif, ex. 'assets/cv/CV-Simon-Duchanaud.pdf'. Respecter la casse exacte.
  cv: {
    file: null,
  },

  // Portrait — déposer l'image dans public/assets/profile/ puis renseigner,
  // ex. 'assets/profile/portrait.webp'. Si `null`, un visuel abstrait est affiché.
  portrait: {
    file: null,
    alt: {
      fr: 'Portrait de Simon DUCHANAUD',
      en: 'Portrait of Simon DUCHANAUD',
      es: 'Retrato de Simon DUCHANAUD',
    },
  },

  // Langue par défaut et langues disponibles (doivent exister dans src/translations/).
  defaultLanguage: 'fr',
  languages: ['fr', 'en', 'es'],

  // Recherche d'alternance.
  availability: {
    open: true, // passer à false pour masquer l'encart
    field: {
      fr: 'Alternance en cybersécurité',
      en: 'Cybersecurity work-study position',
      es: 'Contrato de alternancia en ciberseguridad',
    },
    startDate: '2027-09', // AAAA-MM, formaté selon la langue à l'affichage
    rhythm: {
      fr: '2 semaines en entreprise / 1 semaine à l’école',
      en: '2 weeks at the company / 1 week at school',
      es: '2 semanas en la empresa / 1 semana en la escuela',
    },
  },
};
