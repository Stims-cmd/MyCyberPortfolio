/**
 * Formation et parcours (timeline). Rien n'est renseigné pour l'instant :
 * ne pas inventer d'école, de diplôme, de date ou d'entreprise.
 *
 * ⚠️ Les entrées `demo: true` sont des DONNÉES FICTIVES DE DÉMONSTRATION,
 * affichées uniquement en développement (`npm run dev`), jamais dans le site
 * compilé. Supprimez-les lorsque le vrai parcours est ajouté.
 *
 * Modèle d'une entrée :
 * {
 *   id: 'identifiant-stable',
 *   type: 'education',               // 'education' | 'experience'
 *   title: { fr, en, es },           // diplôme ou poste
 *   organization: 'Nom de l’établissement ou de l’entreprise',
 *   location: 'Ville',               // facultatif
 *   start: '2025-09',                // AAAA-MM
 *   end: null,                       // AAAA-MM, ou null = en cours
 *   description: { fr, en, es },     // facultatif
 *   modules: [{ fr, en, es }],       // facultatif : modules de cours
 * }
 */
export const experience = [
  {
    id: 'demo-formation-en-cours',
    demo: true,
    type: 'education',
    title: {
      fr: '[Démo] Formation fictive en cours',
      en: '[Demo] Fictional ongoing programme',
      es: '[Demo] Formación ficticia en curso',
    },
    organization: '[Démo] Établissement fictif',
    location: '[Démo] Ville',
    start: '2025-09',
    end: null,
    description: {
      fr: 'Entrée de démonstration : vérifie l’affichage d’une formation en cours.',
      en: 'Demo entry: checks how an ongoing programme is displayed.',
      es: 'Entrada de demostración: comprueba la visualización de una formación en curso.',
    },
    modules: [
      { fr: '[Démo] Module A', en: '[Demo] Module A', es: '[Demo] Módulo A' },
      { fr: '[Démo] Module B', en: '[Demo] Module B', es: '[Demo] Módulo B' },
      { fr: '[Démo] Module C', en: '[Demo] Module C', es: '[Demo] Módulo C' },
    ],
  },
  {
    id: 'demo-experience',
    demo: true,
    type: 'experience',
    title: { fr: '[Démo] Expérience fictive', en: '[Demo] Fictional experience', es: '[Demo] Experiencia ficticia' },
    organization: '[Démo] Entreprise fictive',
    start: '2025-06',
    end: '2025-08',
  },
];
