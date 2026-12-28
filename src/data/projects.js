/**
 * Projets du portfolio.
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
 *   demo: true,                        // facultatif : donnée fictive, visible en développement uniquement
 * }
 * Sans image, un visuel neutre est généré automatiquement.
 */
export const projects = [
  {
    id: 'web-security-forensic',
    category: 'pentest',
    origin: 'ecole',
    title: {
      fr: 'Sécurité des applications web : audit et forensic',
      en: 'Web application security: auditing and forensics',
      es: 'Seguridad de aplicaciones web: auditoría y análisis forense',
    },
    summary: {
      fr: 'Tester la sécurité d’applications web comme le ferait un attaquant, repérer les failles les plus courantes et proposer des corrections.',
      en: 'Testing the security of web applications the way an attacker would, spotting the most common flaws and suggesting fixes.',
      es: 'Probar la seguridad de aplicaciones web como lo haría un atacante, detectar los fallos más comunes y proponer correcciones.',
    },
    presentation: {
      fr: `Projet réalisé dans le cadre du module « Maîtrise de l’information & intrusion » à Guardia.

L’objectif était de comprendre comment une application web protège l’accès de ses utilisateurs (connexion, double authentification, connexion unique) et comment un attaquant peut contourner ces protections. À travers des challenges pratiques et des audits, j’ai recherché les failles les plus répandues, analysé du code source pour y détecter des erreurs ou des secrets oubliés (mots de passe, clés d’accès), et étudié les risques liés aux composants logiciels fournis par des tiers.

Le module s’est conclu par un projet de synthèse orienté forensic : analyser et corriger du code source, puis rédiger une synthèse technique.`,
      en: `Project carried out as part of the “Information control & intrusion” module at Guardia.

The goal was to understand how a web application protects user access (login, two-factor authentication, single sign-on) and how an attacker can get around these protections. Through hands-on challenges and audits, I looked for the most widespread flaws, analysed source code to find mistakes or forgotten secrets (passwords, access keys), and studied the risks posed by third-party software components.

The module ended with a forensics-oriented capstone project: analysing and fixing source code, then writing a technical summary.`,
      es: `Proyecto realizado en el marco del módulo «Control de la información e intrusión» en Guardia.

El objetivo era comprender cómo una aplicación web protege el acceso de sus usuarios (inicio de sesión, doble autenticación, inicio de sesión único) y cómo un atacante puede eludir esas protecciones. A través de retos prácticos y auditorías, busqué los fallos más extendidos, analicé código fuente para detectar errores o secretos olvidados (contraseñas, claves de acceso) y estudié los riesgos ligados a los componentes de software de terceros.

El módulo concluyó con un proyecto de síntesis orientado al análisis forense: analizar y corregir código fuente y redactar una síntesis técnica.`,
    },
    objectives: {
      fr: [
        'Comprendre les mécanismes d’authentification modernes (MFA, JWT, SSO, OAuth2, OIDC)',
        'Identifier et exploiter des vulnérabilités de l’OWASP Top 10',
        'Détecter des failles et des secrets dans le code source',
        'Évaluer les risques liés à la chaîne d’approvisionnement logicielle',
        'Rédiger une synthèse technique orientée forensic',
      ],
      en: [
        'Understand modern authentication mechanisms (MFA, JWT, SSO, OAuth2, OIDC)',
        'Identify and exploit OWASP Top 10 vulnerabilities',
        'Detect flaws and secrets in source code',
        'Assess software supply chain risks',
        'Write a forensics-oriented technical summary',
      ],
      es: [
        'Comprender los mecanismos de autenticación modernos (MFA, JWT, SSO, OAuth2, OIDC)',
        'Identificar y explotar vulnerabilidades del OWASP Top 10',
        'Detectar fallos y secretos en el código fuente',
        'Evaluar los riesgos de la cadena de suministro de software',
        'Redactar una síntesis técnica orientada al análisis forense',
      ],
    },
    tools: ['Burp Suite', 'OWASP Top 10', 'JWT', 'OAuth2', 'OIDC', 'Git'],
    keywords: [
      'audit de sécurité',
      'sécurité web',
      'authentification',
      'MFA',
      'SSO',
      'analyse de code source',
      'forensic',
      'supply chain',
      'web security',
    ],
  },
  {
    id: 'ot-iot-ia',
    category: 'grc',
    origin: 'ecole',
    title: {
      fr: 'Cybersécurité industrielle, objets connectés et IA',
      en: 'Industrial cybersecurity, connected devices and AI',
      es: 'Ciberseguridad industrial, objetos conectados e IA',
    },
    summary: {
      fr: 'Analyser les risques d’un site industriel connecté (machines, capteurs, intelligence artificielle) et définir les mesures pour le protéger.',
      en: 'Analysing the risks of a connected industrial site (machines, sensors, artificial intelligence) and defining measures to protect it.',
      es: 'Analizar los riesgos de una planta industrial conectada (máquinas, sensores, inteligencia artificial) y definir las medidas para protegerla.',
    },
    presentation: {
      fr: `Projet réalisé dans le cadre du module « Introduction à la cyber industrielle, IoT et IA » à Guardia.

Les sites industriels modernes relient leurs machines (OT), des capteurs connectés (IoT) et parfois de l’intelligence artificielle. Ce projet consistait à analyser une telle architecture pour repérer ses points faibles, ses dépendances et ce qu’elle expose, puis à classer les risques selon leur impact sur l’activité.

En m’appuyant sur les exigences réglementaires et les recommandations applicables, notamment celles de l’ANSSI, j’ai proposé des mesures de durcissement ainsi que des mesures de prévention, de contrôle et de réponse aux incidents, y compris pour les usages de l’IA.`,
      en: `Project carried out as part of the “Introduction to industrial cybersecurity, IoT and AI” module at Guardia.

Modern industrial sites connect their machines (OT), networked sensors (IoT) and sometimes artificial intelligence. This project involved analysing such an architecture to find its weak points, dependencies and exposures, then ranking the risks by their impact on operations.

Drawing on the applicable regulatory requirements and guidelines, including those of ANSSI (the French national cybersecurity agency), I proposed hardening measures as well as prevention, monitoring and incident response measures, including for AI use cases.`,
      es: `Proyecto realizado en el marco del módulo «Introducción a la ciberseguridad industrial, IoT e IA» en Guardia.

Las plantas industriales modernas conectan sus máquinas (OT), sensores conectados (IoT) y, a veces, inteligencia artificial. Este proyecto consistía en analizar una arquitectura de este tipo para detectar sus puntos débiles, sus dependencias y lo que expone, y clasificar después los riesgos según su impacto en la actividad.

Basándome en los requisitos normativos y las recomendaciones aplicables, en particular las de la ANSSI (agencia francesa de ciberseguridad), propuse medidas de bastionado y medidas de prevención, control y respuesta a incidentes, incluidas las relativas a los usos de la IA.`,
    },
    objectives: {
      fr: [
        'Identifier les vulnérabilités, dépendances et expositions d’une architecture OT / IoT',
        'Prioriser les risques selon leur impact opérationnel',
        'Mobiliser le cadre réglementaire et normatif applicable',
        'Définir des mesures de durcissement et de réponse aux incidents',
        'Encadrer la sécurité des usages industriels de l’IA',
      ],
      en: [
        'Identify the vulnerabilities, dependencies and exposures of an OT / IoT architecture',
        'Prioritise risks by operational impact',
        'Apply the relevant regulatory and standards framework',
        'Define hardening and incident response measures',
        'Secure industrial uses of AI',
      ],
      es: [
        'Identificar las vulnerabilidades, dependencias y exposiciones de una arquitectura OT / IoT',
        'Priorizar los riesgos según su impacto operativo',
        'Aplicar el marco normativo y regulatorio pertinente',
        'Definir medidas de bastionado y de respuesta a incidentes',
        'Encuadrar la seguridad de los usos industriales de la IA',
      ],
    },
    tools: ['OT', 'IoT', 'IIoT', 'IA', 'ANSSI'],
    keywords: [
      'cybersécurité industrielle',
      'analyse de risques',
      'sécurité OT',
      'IoT',
      'durcissement',
      'sécurité de l’IA',
      'réponse à incident',
      'AI',
    ],
  },
  {
    id: 'supervision-isr',
    category: 'soc',
    origin: 'ecole',
    title: {
      fr: 'Supervision multi-sites et sondes sur mesure',
      en: 'Multi-site monitoring and custom probes',
      es: 'Supervisión multisede y sondas a medida',
    },
    summary: {
      fr: 'Mettre en place un outil qui surveille en continu l’état des serveurs et du réseau de plusieurs sites, avec des sondes adaptées aux besoins.',
      en: 'Setting up a tool that continuously monitors the health of servers and networks across several sites, with probes tailored to specific needs.',
      es: 'Implantar una herramienta que vigila de forma continua el estado de los servidores y de la red de varias sedes, con sondas adaptadas a las necesidades.',
    },
    presentation: {
      fr: `Projet réalisé dans le cadre du module « Techniques avancées de supervision & surveillance ISR » à Guardia.

La supervision permet de savoir en temps réel si les serveurs et le réseau fonctionnent correctement, et d’être alerté avant qu’un problème ne gêne les utilisateurs. J’ai installé et configuré une solution centralisée, Centreon, pour collecter et afficher les indicateurs essentiels (processeur, mémoire, réseau) de plusieurs sites.

J’ai ensuite développé et déployé des sondes sur mesure pour surveiller des besoins spécifiques, puis configuré l’authentification et les droits d’accès à la plateforme.`,
      en: `Project carried out as part of the “Advanced monitoring & surveillance techniques” module (infrastructure, systems and networks) at Guardia.

Monitoring shows in real time whether servers and networks are working properly, and raises an alert before a problem affects users. I installed and configured a centralised solution, Centreon, to collect and display key indicators (CPU, memory, network) across several sites.

I then developed and deployed custom probes to cover specific needs, and configured authentication and access rights for the platform.`,
      es: `Proyecto realizado en el marco del módulo «Técnicas avanzadas de supervisión y vigilancia» (infraestructuras, sistemas y redes) en Guardia.

La supervisión permite saber en tiempo real si los servidores y la red funcionan correctamente, y recibir una alerta antes de que un problema afecte a los usuarios. Instalé y configuré una solución centralizada, Centreon, para recopilar y mostrar los indicadores esenciales (procesador, memoria, red) de varias sedes.

Después desarrollé y desplegué sondas a medida para cubrir necesidades específicas, y configuré la autenticación y los derechos de acceso a la plataforma.`,
    },
    objectives: {
      fr: [
        'Déployer une supervision centralisée couvrant plusieurs sites',
        'Collecter et visualiser les métriques systèmes et réseau (CPU, RAM, réseau)',
        'Intégrer la supervision à l’infrastructure existante',
        'Développer et déployer des sondes personnalisées',
        'Configurer l’authentification et la gestion des droits d’accès',
      ],
      en: [
        'Deploy centralised monitoring across several sites',
        'Collect and visualise system and network metrics (CPU, RAM, network)',
        'Integrate monitoring into the existing infrastructure',
        'Develop and deploy custom probes',
        'Configure authentication and access rights management',
      ],
      es: [
        'Desplegar una supervisión centralizada que cubra varias sedes',
        'Recopilar y visualizar métricas de sistemas y red (CPU, RAM, red)',
        'Integrar la supervisión en la infraestructura existente',
        'Desarrollar y desplegar sondas personalizadas',
        'Configurar la autenticación y la gestión de los derechos de acceso',
      ],
    },
    tools: ['Centreon', 'OPNsense', 'Linux', 'AlmaLinux', 'Debian'],
    keywords: [
      'supervision',
      'monitoring',
      'administration Linux',
      'sondes',
      'métriques',
      'gestion des accès',
    ],
  },
  {
    id: 'infrastructure-audit-isr',
    category: 'network',
    origin: 'ecole',
    title: {
      fr: 'Audit et sécurisation d’une infrastructure client',
      en: 'Auditing and securing a client infrastructure',
      es: 'Auditoría y protección de la infraestructura de un cliente',
    },
    summary: {
      fr: 'Dans une mise en situation client, auditer une infrastructure informatique, identifier ses failles puis la reconstruire de façon plus fiable et mieux sécurisée.',
      en: 'In a simulated client engagement, auditing an IT infrastructure, identifying its weaknesses, then rebuilding it to be more reliable and secure.',
      es: 'En una simulación con un cliente, auditar una infraestructura informática, identificar sus fallos y reconstruirla de forma más fiable y segura.',
    },
    presentation: {
      fr: `Projet réalisé dans le cadre du module « Techniques avancées de sécurisation ISR et automatisation » à Guardia.

Dans une mise en situation de prestataire informatique, j’ai conçu une méthode d’audit et un modèle de rapport technique, puis analysé les systèmes et services réseau existants du client pour repérer les dysfonctionnements et les risques de sécurité.

J’ai ensuite conçu et configuré une infrastructure adaptée à ses besoins (annuaire Active Directory, services DNS et DHCP, serveurs Windows et Linux), en appliquant les bonnes pratiques de sécurisation et en automatisant une partie de la configuration avec Ansible.`,
      en: `Project carried out as part of the “Advanced security techniques and automation” module (infrastructure, systems and networks) at Guardia.

Acting as an IT service provider, I designed an audit method and a technical report template, then analysed the client’s existing systems and network services to identify malfunctions and security risks.

I then designed and configured an infrastructure suited to the client’s needs (Active Directory, DNS and DHCP services, Windows and Linux servers), applying security best practices and automating part of the configuration with Ansible.`,
      es: `Proyecto realizado en el marco del módulo «Técnicas avanzadas de protección y automatización» (infraestructuras, sistemas y redes) en Guardia.

En una simulación como proveedor de servicios informáticos, diseñé un método de auditoría y una plantilla de informe técnico, y analicé los sistemas y servicios de red existentes del cliente para detectar disfunciones y riesgos de seguridad.

Después diseñé y configuré una infraestructura adaptada a sus necesidades (Active Directory, servicios DNS y DHCP, servidores Windows y Linux), aplicando buenas prácticas de seguridad y automatizando parte de la configuración con Ansible.`,
    },
    objectives: {
      fr: [
        'Concevoir une méthodologie d’audit et un modèle de rapport technique',
        'Analyser l’existant et identifier les risques de sécurité',
        'Concevoir une infrastructure adaptée aux besoins du client',
        'Déployer les services essentiels (Active Directory, DNS, DHCP)',
        'Appliquer les bonnes pratiques de sécurisation et automatiser la configuration',
      ],
      en: [
        'Design an audit methodology and a technical report template',
        'Analyse the existing setup and identify security risks',
        'Design an infrastructure suited to the client’s needs',
        'Deploy core services (Active Directory, DNS, DHCP)',
        'Apply security best practices and automate configuration',
      ],
      es: [
        'Diseñar una metodología de auditoría y una plantilla de informe técnico',
        'Analizar la situación existente e identificar los riesgos de seguridad',
        'Diseñar una infraestructura adaptada a las necesidades del cliente',
        'Desplegar los servicios esenciales (Active Directory, DNS, DHCP)',
        'Aplicar buenas prácticas de seguridad y automatizar la configuración',
      ],
    },
    tools: ['Active Directory', 'Windows Server', 'Linux', 'DNS', 'DHCP', 'Ansible'],
    keywords: [
      'audit d’infrastructure',
      'administration systèmes',
      'administration réseau',
      'sécurité des infrastructures',
      'analyse des besoins',
      'documentation technique',
      'automatisation',
    ],
  },
];
