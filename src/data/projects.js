/**
 * Projets du portfolio.
 *
 * ⚠️ Les projets marqués `demo: true` sont des DONNÉES FICTIVES DE
 * DÉMONSTRATION, utiles au développement. Ils ne sont affichés qu'en
 * mode développement (`npm run dev`) et jamais dans le site compilé.
 * Supprimez-les lorsque les vrais projets sont ajoutés.
 * Les liens example.com sont volontairement factices.
 *
 * Modèle d'un projet (seuls id, category, origin et title sont obligatoires) :
 * {
 *   id: 'identifiant-stable',          // unique, ne change jamais
 *   slug: 'identifiant-stable',        // facultatif, = id par défaut
 *   category: 'soc',                   // id de src/data/categories.js
 *   origin: 'ecole',                   // 'pro' | 'perso' | 'ecole'
 *   title:        { fr, en, es },
 *   summary:      { fr, en, es },      // description courte et vulgarisée (carte)
 *   presentation: { fr, en, es },      // présentation non technique (modale) ;
 *                                      // séparer les paragraphes par une ligne vide
 *   objectives:   { fr: [...], en: [...], es: [...] },
 *   tools: ['Wireshark', 'Python'],    // logiciels, outils, technologies
 *   keywords: ['réseau', 'analyse'],   // mots-clés supplémentaires pour la recherche
 *   image: 'assets/projects/mon-projet.webp', // dans public/, casse exacte, ratio 16:10 conseillé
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
      fr: 'Ce projet n’existe pas : il sert uniquement à tester l’affichage des modales.\n\nCe deuxième paragraphe vérifie que les sauts de ligne sont bien respectés.',
      en: 'This project does not exist: it is only used to test the modal layout.\n\nThis second paragraph checks that line breaks are preserved.',
      es: 'Este proyecto no existe: solo sirve para probar la visualización de los modales.\n\nEste segundo párrafo comprueba que se respetan los saltos de línea.',
    },
    objectives: {
      fr: ['Objectif de démonstration 1', 'Objectif de démonstration 2'],
      en: ['Demo objective 1', 'Demo objective 2'],
      es: ['Objetivo de demostración 1', 'Objetivo de demostración 2'],
    },
    tools: ['Wireshark', 'Zeek', 'Suricata', 'Python'],
    keywords: ['pcap', 'détection'],
    image: 'assets/projects/demo-placeholder.svg',
    imageAlt: {
      fr: 'Illustration abstraite de démonstration',
      en: 'Abstract demo illustration',
      es: 'Ilustración abstracta de demostración',
    },
    github: 'https://example.com/demo-depot',
    links: [
      {
        label: { fr: 'Lien complémentaire (démo)', en: 'Additional link (demo)', es: 'Enlace adicional (demo)' },
        url: 'https://example.com/demo-lien',
      },
    ],
  },
  {
    id: 'demo-lab-audit',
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
    // Image volontairement introuvable : vérifie le visuel de remplacement.
    image: 'assets/projects/introuvable.webp',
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
    id: 'demo-supervision',
    demo: true,
    category: 'network',
    origin: 'ecole',
    title: {
      fr: '[Démo] Supervision d’un petit réseau',
      en: '[Demo] Monitoring a small network',
      es: '[Demo] Supervisión de una red pequeña',
    },
    summary: {
      fr: 'Projet fictif de démonstration avec un résumé volontairement plus long que les autres, afin de vérifier que la carte tronque proprement le texte sans casser la grille.',
      en: 'Fictional demo project with a deliberately longer summary than the others, to check that the card truncates the text cleanly without breaking the grid.',
      es: 'Proyecto ficticio de demostración con un resumen deliberadamente más largo que los demás, para comprobar que la tarjeta recorta el texto sin romper la cuadrícula.',
    },
    presentation: {
      fr: Array(6)
        .fill('Paragraphe de démonstration répété pour vérifier que le contenu de la modale défile correctement, sans faire défiler la page en arrière-plan.')
        .join('\n\n'),
      en: Array(6)
        .fill('Demo paragraph repeated to check that the modal content scrolls correctly without scrolling the page behind it.')
        .join('\n\n'),
      es: Array(6)
        .fill('Párrafo de demostración repetido para comprobar que el contenido del modal se desplaza correctamente sin mover la página de fondo.')
        .join('\n\n'),
    },
    objectives: {
      fr: ['Objectif de démonstration A', 'Objectif de démonstration B', 'Objectif de démonstration C'],
      en: ['Demo objective A', 'Demo objective B', 'Demo objective C'],
      es: ['Objetivo de demostración A', 'Objetivo de demostración B', 'Objetivo de demostración C'],
    },
    tools: ['pfSense', 'Zabbix', 'Cisco Packet Tracer', 'VLAN', 'SNMP', 'Grafana'],
    keywords: ['monitoring', 'routage'],
  },
  {
    id: 'demo-durcissement-linux',
    demo: true,
    category: 'systems',
    origin: 'perso',
    title: {
      fr: '[Démo] Durcissement d’un serveur Linux',
      en: '[Demo] Hardening a Linux server',
      es: '[Demo] Bastionado de un servidor Linux',
    },
    summary: {
      fr: 'Projet fictif de démonstration : réduire les points d’entrée d’un serveur.',
      en: 'Fictional demo project: reducing a server’s entry points.',
      es: 'Proyecto ficticio de demostración: reducir los puntos de entrada de un servidor.',
    },
    tools: ['Debian', 'SSH', 'Lynis'],
    keywords: ['hardening', 'sécurité système'],
  },
  {
    id: 'demo-classification-ia',
    demo: true,
    category: 'ai',
    origin: 'ecole',
    title: {
      fr: '[Démo] Classification d’e-mails avec l’IA',
      en: '[Demo] Email classification with AI',
      es: '[Demo] Clasificación de correos con IA',
    },
    summary: {
      fr: 'Projet fictif de démonstration : trier automatiquement des messages.',
      en: 'Fictional demo project: automatically sorting messages.',
      es: 'Proyecto ficticio de demostración: clasificar mensajes automáticamente.',
    },
    tools: ['Python', 'scikit-learn', 'Jupyter'],
    keywords: ['machine learning', 'phishing'],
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
