/**
 * Projets du portfolio.
 *
 * ⚠️ Les projets marqués `demo: true` sont des DONNÉES FICTIVES DE
 * DÉMONSTRATION, utiles au développement. Ils ne sont affichés qu'en
 * mode développement (`npm run dev`) et jamais dans le site compilé.
 * Supprimez-les lorsque les vrais projets sont ajoutés.
 *
 * Modèle d'un projet (seuls id, category, origin et title sont obligatoires) :
 * {
 *   id: 'identifiant-stable',          // unique, ne change jamais
 *   slug: 'identifiant-stable',        // facultatif, = id par défaut
 *   category: 'soc',                   // id de src/data/categories.js
 *   origin: 'ecole',                   // 'pro' | 'perso' | 'ecole'
 *   title:        { fr, en, es },
 *   summary:      { fr, en, es },      // description courte (carte)
 *   presentation: { fr, en, es },      // texte non technique (modale)
 *   objectives:   { fr: [...], en: [...], es: [...] },
 *   tools: ['Wireshark', 'Python'],    // logiciels, outils, technologies
 *   keywords: ['réseau', 'analyse'],   // mots-clés supplémentaires pour la recherche
 *   image: 'assets/projects/mon-projet.webp', // dans public/, casse exacte
 *   imageAlt: { fr, en, es },
 *   github: 'https://github.com/...',  // facultatif
 *   links: [{ label: { fr, en, es }, url: 'https://...' }], // facultatif
 * }
 */
export const projects = [
  {
    id: 'demo-analyse-trafic',
    demo: true,
    category: 'soc',
    origin: 'ecole',
    title: {
      fr: '[Démo] Analyse de trafic réseau',
      en: '[Demo] Network traffic analysis',
      es: '[Demo] Análisis de tráfico de red',
    },
    summary: {
      fr: 'Projet fictif de démonstration : repérer une activité suspecte dans un enregistrement réseau.',
      en: 'Fictional demo project: spotting suspicious activity in a network capture.',
      es: 'Proyecto ficticio de demostración: detectar actividad sospechosa en una captura de red.',
    },
    presentation: {
      fr: 'Ce projet n’existe pas : il sert uniquement à tester l’affichage des modales.',
      en: 'This project does not exist: it is only used to test the modal layout.',
      es: 'Este proyecto no existe: solo sirve para probar la visualización de los modales.',
    },
    objectives: {
      fr: ['Objectif de démonstration 1', 'Objectif de démonstration 2'],
      en: ['Demo objective 1', 'Demo objective 2'],
      es: ['Objetivo de demostración 1', 'Objetivo de demostración 2'],
    },
    tools: ['Wireshark', 'Zeek'],
    keywords: ['pcap', 'détection'],
  },
  {
    id: 'demo-lab-active-directory',
    demo: true,
    category: 'pentest',
    origin: 'perso',
    title: {
      fr: '[Démo] Laboratoire d’audit',
      en: '[Demo] Audit lab',
      es: '[Demo] Laboratorio de auditoría',
    },
    summary: {
      fr: 'Projet fictif de démonstration : un environnement de test isolé.',
      en: 'Fictional demo project: an isolated test environment.',
      es: 'Proyecto ficticio de demostración: un entorno de pruebas aislado.',
    },
    tools: ['VirtualBox', 'Nmap'],
    keywords: ['lab', 'audit'],
  },
  {
    id: 'demo-script-automatisation',
    demo: true,
    category: 'dev',
    origin: 'pro',
    title: {
      fr: '[Démo] Script d’automatisation',
      en: '[Demo] Automation script',
      es: '[Demo] Script de automatización',
    },
    summary: {
      fr: 'Projet fictif de démonstration : automatiser une tâche répétitive.',
      en: 'Fictional demo project: automating a repetitive task.',
      es: 'Proyecto ficticio de demostración: automatizar una tarea repetitiva.',
    },
    tools: ['Python', 'Bash'],
    keywords: ['script'],
  },
  {
    id: 'demo-projet-incomplet',
    demo: true,
    category: 'cloud',
    origin: 'ecole',
    // Volontairement incomplet : vérifie que les valeurs par défaut évitent toute casse.
    title: { fr: '[Démo] Projet incomplet (test de robustesse)' },
  },
];
