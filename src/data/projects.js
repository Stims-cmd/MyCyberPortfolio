/**
 * Projets du portfolio.
 *
 * Modèle d'un projet (seuls id, category, origin et title sont obligatoires) :
 * {
 *   id: 'identifiant-stable',          // unique, ne change jamais
 *   slug: 'identifiant-stable',        // facultatif, = id par défaut
 *   category: 'soc',                   // id de src/data/categories.js
 *   origin: 'ecole',                   // 'pro' | 'perso' | 'ecole'
 *   date: '2026-12',                   // AAAA-MM (ou AAAA) : fin du projet, ou début si ongoing
 *   team: 'team',                      // 'solo' | 'team' : réalisé seul ou en équipe
 *   ongoing: true,                     // facultatif : projet toujours en cours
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
 * ORDRE D'AFFICHAGE = ordre de ce fichier, du plus récent au plus ancien :
 * ajouter un nouveau projet en haut de la liste (projets en cours d'abord).
 * Sans date, rien n'est affiché. Sans image, un visuel neutre est généré.
 */
export const projects = [
  {
    id: 'dashboard-jarvis',
    category: 'dev',
    origin: 'perso',
    team: 'solo',
    date: '2026-10',
    ongoing: true,
    title: {
      fr: 'Jarvis, mon tableau de bord personnel sécurisé',
      en: 'Jarvis, my secure personal dashboard',
      es: 'Jarvis, mi panel personal seguro',
    },
    summary: {
      fr: 'Un tableau de bord web auto-hébergé qui rassemble ma veille cyber quotidienne, la surveillance de ma propre exposition en ligne et le suivi de mes candidatures.',
      en: 'A self-hosted web dashboard bringing together my daily cyber news, monitoring of my own online exposure and tracking of my job applications.',
      es: 'Un panel web autoalojado que reúne mi vigilancia diaria de ciberseguridad, la supervisión de mi propia exposición en internet y el seguimiento de mis candidaturas.',
    },
    presentation: {
      fr: `Projet personnel développé depuis octobre 2026. Jarvis est un tableau de bord en fenêtres, où chaque module collecte des informations et les affiche dans sa propre fenêtre.

Veille cyber : deux fois par jour, Jarvis lit les alertes publiques du CERT-FR et l’actualité cyber, puis l’IA Claude en rédige une revue de presse d’environ cinq minutes. OSINT : chaque semaine, il vérifie ce qu’on peut trouver publiquement sur moi (fuites de données, comptes associés à mes pseudos, mentions de mon nom), et présente ces résultats comme le ferait un attaquant, avec la parade à chaque risque. D’autres modules suivent mes candidatures et gèrent mes agents IA.

La sécurité est au cœur du projet : mot de passe haché (Argon2), double authentification, limitation des tentatives de connexion, outils tiers exécutés dans des conteneurs isolés, et accès à distance uniquement par un réseau privé chiffré (Tailscale), sans port ouvert sur Internet.`,
      en: `Personal project under development since October 2026. Jarvis is a window-based dashboard where each module collects information and shows it in its own window.

Cyber news: twice a day, Jarvis reads public alerts from CERT-FR (the French government CERT) and cyber news, and Claude AI writes a review of about five minutes. OSINT: every week, it checks what can be found publicly about me (data breaches, accounts linked to my usernames, mentions of my name) and presents the results the way an attacker would, with a countermeasure for each risk. Other modules track my job applications and manage my AI agents.

Security is at the heart of the project: hashed password (Argon2), two-factor authentication, login rate limiting, third-party tools run in isolated containers, and remote access only through an encrypted private network (Tailscale), with no port open to the Internet.`,
      es: `Proyecto personal en desarrollo desde octubre de 2026. Jarvis es un panel en ventanas, donde cada módulo recopila información y la muestra en su propia ventana.

Vigilancia de ciberseguridad: dos veces al día, Jarvis lee las alertas públicas del CERT-FR (el CERT del Gobierno francés) y la actualidad cibernética, y la IA Claude redacta una revista de prensa de unos cinco minutos. OSINT: cada semana, comprueba lo que se puede encontrar públicamente sobre mí (filtraciones de datos, cuentas asociadas a mis seudónimos, menciones de mi nombre) y presenta los resultados como lo haría un atacante, con la contramedida para cada riesgo. Otros módulos siguen mis candidaturas y gestionan mis agentes de IA.

La seguridad está en el centro del proyecto: contraseña con hash (Argon2), doble autenticación, limitación de intentos de inicio de sesión, herramientas de terceros ejecutadas en contenedores aislados y acceso remoto únicamente a través de una red privada cifrada (Tailscale), sin ningún puerto abierto a internet.`,
    },
    objectives: {
      fr: [
        'Automatiser ma veille cyber à partir de sources officielles',
        'Surveiller ma propre exposition publique (OSINT) et savoir comment la réduire',
        'Concevoir une application sécurisée dès le départ',
        'Isoler le code tiers et les agents IA dans des conteneurs dédiés',
        'Déployer une application complète avec Docker',
      ],
      en: [
        'Automate my cyber news watch using official sources',
        'Monitor my own public exposure (OSINT) and learn how to reduce it',
        'Design an application that is secure from the start',
        'Isolate third-party code and AI agents in dedicated containers',
        'Deploy a complete application with Docker',
      ],
      es: [
        'Automatizar mi vigilancia de ciberseguridad a partir de fuentes oficiales',
        'Supervisar mi propia exposición pública (OSINT) y saber cómo reducirla',
        'Diseñar una aplicación segura desde el principio',
        'Aislar el código de terceros y los agentes de IA en contenedores dedicados',
        'Desplegar una aplicación completa con Docker',
      ],
    },
    tools: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Docker', 'nginx', 'Tailscale', 'API Claude', 'Sherlock'],
    keywords: [
      'veille cyber',
      'CERT-FR',
      'OSINT',
      'empreinte numérique',
      'double authentification',
      'TOTP',
      'Argon2',
      'IA',
      'AI',
      'agents',
      'auto-hébergement',
      'dashboard',
    ],
  },
  {
    id: 'applyswipe',
    category: 'dev',
    origin: 'perso',
    team: 'solo',
    date: '2026-12',
    ongoing: true,
    title: {
      fr: 'ApplySwipe, trier les offres de stage et d’alternance d’un geste',
      en: 'ApplySwipe, sorting internship and work-study offers with a swipe',
      es: 'ApplySwipe, clasificar ofertas de prácticas y alternancia con un gesto',
    },
    summary: {
      fr: 'Une application web qui rassemble les offres de stage et d’alternance en cybersécurité et permet de les trier une par une en les faisant glisser, comme sur une appli de rencontre.',
      en: 'A web app that gathers cybersecurity internship and work-study offers and lets you sort them one by one with a swipe, like a dating app.',
      es: 'Una aplicación web que reúne las ofertas de prácticas y alternancia en ciberseguridad y permite clasificarlas una a una deslizándolas, como en una app de citas.',
    },
    presentation: {
      fr: `Projet personnel commencé en décembre 2026 et toujours en cours, pour faciliter ma propre recherche de stage et d’alternance.

ApplySwipe collecte les offres uniquement depuis des API officielles (La bonne alternance, Jooble, pages carrières d’entreprises), sans aspirer de site. Chaque offre devient une fiche claire (rémunération, durée, télétravail, missions, profil recherché), classée selon sa pertinence pour la cybersécurité. Il suffit de la faire glisser à droite pour la garder, ou à gauche pour l’écarter, y compris sur téléphone.

Même pour un outil personnel, j’ai appliqué les bonnes pratiques de sécurité web : contenu des offres traité comme non fiable, requêtes SQL paramétrées, protection CSRF, politique de sécurité du contenu (CSP), clés d’API hors du code et dépendances vérifiées. L’application est couverte par des tests automatisés.`,
      en: `Personal project started in December 2026 and still in progress, to make my own internship and work-study search easier.

ApplySwipe collects offers only from official APIs (La bonne alternance, Jooble, company career pages), without scraping any website. Each offer becomes a clear card (pay, duration, remote work, tasks, desired profile), ranked by its relevance to cybersecurity. Swipe right to keep it or left to dismiss it, on a phone too.

Even for a personal tool, I applied web security best practices: offer content treated as untrusted, parameterised SQL queries, CSRF protection, a content security policy (CSP), API keys kept out of the code and audited dependencies. The application is covered by automated tests.`,
      es: `Proyecto personal iniciado en diciembre de 2026 y todavía en curso, para facilitar mi propia búsqueda de prácticas y alternancia.

ApplySwipe recopila las ofertas únicamente desde API oficiales (La bonne alternance, Jooble, páginas de empleo de empresas), sin extraer datos de ningún sitio web. Cada oferta se convierte en una ficha clara (remuneración, duración, teletrabajo, misiones, perfil buscado), ordenada según su pertinencia para la ciberseguridad. Basta con deslizarla a la derecha para guardarla o a la izquierda para descartarla, también en el móvil.

Incluso para una herramienta personal, apliqué buenas prácticas de seguridad web: contenido de las ofertas tratado como no fiable, consultas SQL parametrizadas, protección CSRF, política de seguridad de contenido (CSP), claves de API fuera del código y dependencias auditadas. La aplicación está cubierta por pruebas automatizadas.`,
    },
    objectives: {
      fr: [
        'Rassembler des offres issues de plusieurs API officielles, sans doublon',
        'Présenter chaque offre de façon claire et la classer par pertinence',
        'Proposer une interface tactile utilisable sur téléphone',
        'Appliquer les bonnes pratiques de sécurité web',
        'Tester l’application avec pytest',
      ],
      en: [
        'Gather offers from several official APIs, without duplicates',
        'Present each offer clearly and rank it by relevance',
        'Provide a touch interface that works on a phone',
        'Apply web security best practices',
        'Test the application with pytest',
      ],
      es: [
        'Reunir ofertas de varias API oficiales, sin duplicados',
        'Presentar cada oferta con claridad y ordenarla por pertinencia',
        'Ofrecer una interfaz táctil utilizable en el móvil',
        'Aplicar buenas prácticas de seguridad web',
        'Probar la aplicación con pytest',
      ],
    },
    tools: ['Python', 'Flask', 'SQLite', 'Jinja', 'JavaScript', 'pytest', 'pip-audit', 'Tailscale'],
    keywords: ['recherche d’alternance', 'API', 'sécurité web', 'CSRF', 'CSP', 'application web', 'swipe', 'mobile'],
  },
  {
    id: 'infrastructure-audit-isr',
    category: 'network',
    origin: 'ecole',
    team: 'team',
    date: '2026-12',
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
      fr: `Projet d’équipe réalisé dans le cadre du module « Techniques avancées de sécurisation ISR et automatisation » à Guardia.

Dans une mise en situation de prestataire informatique, nous avons conçu une méthode d’audit et un modèle de rapport technique, puis analysé les systèmes et services réseau existants du client pour repérer les dysfonctionnements et les risques de sécurité.

Nous avons ensuite conçu et configuré une infrastructure adaptée à ses besoins (annuaire Active Directory, services DNS et DHCP, serveurs Windows et Linux), en appliquant les bonnes pratiques de sécurisation et en automatisant une partie de la configuration avec Ansible.`,
      en: `Team project carried out as part of the “Advanced security techniques and automation” module (infrastructure, systems and networks) at Guardia.

Acting as an IT service provider, we designed an audit method and a technical report template, then analysed the client’s existing systems and network services to identify malfunctions and security risks.

We then designed and configured an infrastructure suited to the client’s needs (Active Directory, DNS and DHCP services, Windows and Linux servers), applying security best practices and automating part of the configuration with Ansible.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Técnicas avanzadas de protección y automatización» (infraestructuras, sistemas y redes) en Guardia.

En una simulación como proveedor de servicios informáticos, diseñamos un método de auditoría y una plantilla de informe técnico, y analizamos los sistemas y servicios de red existentes del cliente para detectar disfunciones y riesgos de seguridad.

Después diseñamos y configuramos una infraestructura adaptada a sus necesidades (Active Directory, servicios DNS y DHCP, servidores Windows y Linux), aplicando buenas prácticas de seguridad y automatizando parte de la configuración con Ansible.`,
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
    image: 'assets/projects/infrastructure-audit-isr.webp',
    imageAlt: {
      fr: 'Schéma en deux étapes : auditer l’infrastructure du client, puis la reconstruire avec Active Directory, DNS, DHCP et Ansible',
      en: 'Two-step diagram: auditing the client’s infrastructure, then rebuilding it with Active Directory, DNS, DHCP and Ansible',
      es: 'Esquema en dos etapas: auditar la infraestructura del cliente y reconstruirla con Active Directory, DNS, DHCP y Ansible',
    },
  },
  {
    id: 'supervision-isr',
    category: 'soc',
    origin: 'ecole',
    team: 'team',
    date: '2026-11',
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
      fr: `Projet d’équipe réalisé dans le cadre du module « Techniques avancées de supervision & surveillance ISR » à Guardia.

La supervision permet de savoir en temps réel si les serveurs et le réseau fonctionnent correctement, et d’être alerté avant qu’un problème ne gêne les utilisateurs. Nous avons installé et configuré une solution centralisée, Centreon, pour collecter et afficher les indicateurs essentiels (processeur, mémoire, réseau) de plusieurs sites.

Nous avons ensuite développé et déployé des sondes sur mesure pour surveiller des besoins spécifiques, puis configuré l’authentification et les droits d’accès à la plateforme.`,
      en: `Team project carried out as part of the “Advanced monitoring & surveillance techniques” module (infrastructure, systems and networks) at Guardia.

Monitoring shows in real time whether servers and networks are working properly, and raises an alert before a problem affects users. We installed and configured a centralised solution, Centreon, to collect and display key indicators (CPU, memory, network) across several sites.

We then developed and deployed custom probes to cover specific needs, and configured authentication and access rights for the platform.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Técnicas avanzadas de supervisión y vigilancia» (infraestructuras, sistemas y redes) en Guardia.

La supervisión permite saber en tiempo real si los servidores y la red funcionan correctamente, y recibir una alerta antes de que un problema afecte a los usuarios. Instalamos y configuramos una solución centralizada, Centreon, para recopilar y mostrar los indicadores esenciales (procesador, memoria, red) de varias sedes.

Después desarrollamos y desplegamos sondas a medida para cubrir necesidades específicas, y configuramos la autenticación y los derechos de acceso a la plataforma.`,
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
    image: 'assets/projects/supervision-isr.webp',
    imageAlt: {
      fr: 'Schéma de la supervision : plusieurs sites reliés à Centreon, qui réunit indicateurs, sondes sur mesure et gestion des accès',
      en: 'Monitoring diagram: several sites connected to Centreon, which brings together metrics, custom probes and access management',
      es: 'Esquema de la supervisión: varios sitios conectados a Centreon, que reúne indicadores, sondas a medida y gestión de accesos',
    },
  },
  {
    id: 'web-security-forensic',
    category: 'pentest',
    origin: 'ecole',
    team: 'team',
    date: '2026-10',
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
      fr: `Projet d’équipe réalisé dans le cadre du module « Maîtrise de l’information & intrusion » à Guardia.

L’objectif était de comprendre comment une application web protège l’accès de ses utilisateurs (connexion, double authentification, connexion unique) et comment un attaquant peut contourner ces protections. À travers des challenges pratiques et des audits, nous avons recherché les failles les plus répandues, analysé du code source pour y détecter des erreurs ou des secrets oubliés (mots de passe, clés d’accès), et étudié les risques liés aux composants logiciels fournis par des tiers.

Le module s’est conclu par un projet de synthèse orienté forensic : analyser et corriger du code source, puis rédiger une synthèse technique.`,
      en: `Team project carried out as part of the “Information control & intrusion” module at Guardia.

The goal was to understand how a web application protects user access (login, two-factor authentication, single sign-on) and how an attacker can get around these protections. Through hands-on challenges and audits, we looked for the most widespread flaws, analysed source code to find mistakes or forgotten secrets (passwords, access keys), and studied the risks posed by third-party software components.

The module ended with a forensics-oriented capstone project: analysing and fixing source code, then writing a technical summary.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Control de la información e intrusión» en Guardia.

El objetivo era comprender cómo una aplicación web protege el acceso de sus usuarios (inicio de sesión, doble autenticación, inicio de sesión único) y cómo un atacante puede eludir esas protecciones. A través de retos prácticos y auditorías, buscamos los fallos más extendidos, analizamos código fuente para detectar errores o secretos olvidados (contraseñas, claves de acceso) y estudiamos los riesgos ligados a los componentes de software de terceros.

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
    image: 'assets/projects/web-security-forensic.webp',
    imageAlt: {
      fr: 'Les quatre axes de l’audit web : authentification, OWASP Top 10, code source et composants tiers, puis une synthèse forensic',
      en: 'The four areas of the web audit: authentication, OWASP Top 10, source code and third-party components, then a forensic summary',
      es: 'Los cuatro ejes de la auditoría web: autenticación, OWASP Top 10, código fuente y componentes de terceros, y una síntesis forense',
    },
  },
  {
    id: 'ot-iot-ia',
    category: 'grc',
    origin: 'ecole',
    team: 'team',
    date: '2026-09',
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
      fr: `Projet d’équipe réalisé dans le cadre du module « Introduction à la cyber industrielle, IoT et IA » à Guardia.

Les sites industriels modernes relient leurs machines (OT), des capteurs connectés (IoT) et parfois de l’intelligence artificielle. Ce projet consistait à analyser une telle architecture pour repérer ses points faibles, ses dépendances et ce qu’elle expose, puis à classer les risques selon leur impact sur l’activité.

En nous appuyant sur les exigences réglementaires et les recommandations applicables, notamment celles de l’ANSSI, nous avons proposé des mesures de durcissement ainsi que des mesures de prévention, de contrôle et de réponse aux incidents, y compris pour les usages de l’IA.`,
      en: `Team project carried out as part of the “Introduction to industrial cybersecurity, IoT and AI” module at Guardia.

Modern industrial sites connect their machines (OT), networked sensors (IoT) and sometimes artificial intelligence. This project involved analysing such an architecture to find its weak points, dependencies and exposures, then ranking the risks by their impact on operations.

Drawing on the applicable regulatory requirements and guidelines, including those of ANSSI (the French national cybersecurity agency), we proposed hardening measures as well as prevention, monitoring and incident response measures, including for AI use cases.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Introducción a la ciberseguridad industrial, IoT e IA» en Guardia.

Las plantas industriales modernas conectan sus máquinas (OT), sensores conectados (IoT) y, a veces, inteligencia artificial. Este proyecto consistía en analizar una arquitectura de este tipo para detectar sus puntos débiles, sus dependencias y lo que expone, y clasificar después los riesgos según su impacto en la actividad.

Basándonos en los requisitos normativos y las recomendaciones aplicables, en particular las de la ANSSI (agencia francesa de ciberseguridad), propusimos medidas de bastionado y medidas de prevención, control y respuesta a incidentes, incluidas las relativas a los usos de la IA.`,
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
    image: 'assets/projects/ot-iot-ia.webp',
    imageAlt: {
      fr: 'Schéma : IA, capteurs connectés et machines industrielles réunis dans une même analyse de risques, avec les mesures pour les protéger',
      en: 'Diagram: AI, connected sensors and industrial machines brought together in one risk analysis, with the measures to protect them',
      es: 'Esquema: IA, sensores conectados y máquinas industriales reunidos en un mismo análisis de riesgos, con las medidas para protegerlos',
    },
  },
  {
    id: 'soar-shuffle-misp',
    category: 'soc',
    origin: 'pro',
    team: 'solo',
    date: '2026-09',
    title: {
      fr: 'Enrichissement automatique des alertes par la threat intelligence',
      en: 'Automatic alert enrichment with threat intelligence',
      es: 'Enriquecimiento automático de alertas con inteligencia de amenazas',
    },
    summary: {
      fr: 'Un processus automatisé qui repère les connexions vers des adresses connues comme malveillantes et les e-mails rejetés, pour aider les analystes à réagir plus vite.',
      en: 'An automated process that flags connections to known malicious addresses and rejected emails, helping analysts respond faster.',
      es: 'Un proceso automatizado que detecta las conexiones a direcciones conocidas como maliciosas y los correos rechazados, para ayudar a los analistas a reaccionar más rápido.',
    },
    presentation: {
      fr: `Mission réalisée en tant que prestataire pour l’École Normale Supérieure de Lyon.

J’ai conçu un workflow d’automatisation (SOAR) avec Shuffle. Il compare les journaux de sécurité aux indicateurs de menace partagés sur MISP, comme des adresses IP connues pour être malveillantes, et fait ressortir les connexions suspectes ainsi que les e-mails rejetés par le filtrage.

Lorsqu’une correspondance est trouvée, le workflow produit des logs enrichis, exploités ensuite par un corrélateur pour faciliter la détection et l’analyse.`,
      en: `Assignment carried out as a contractor for the École Normale Supérieure de Lyon.

I designed an automation workflow (SOAR) with Shuffle. It compares security logs with the threat indicators shared on MISP, such as IP addresses known to be malicious, and highlights suspicious connections as well as emails rejected by filtering.

Whenever a match is found, the workflow produces enriched logs, which are then used by a correlation engine to make detection and analysis easier.`,
      es: `Misión realizada como proveedor externo para la École Normale Supérieure de Lyon.

Diseñé un workflow de automatización (SOAR) con Shuffle. Compara los registros de seguridad con los indicadores de amenaza compartidos en MISP, como direcciones IP conocidas por ser maliciosas, y destaca las conexiones sospechosas y los correos rechazados por el filtrado.

Cuando se encuentra una coincidencia, el workflow genera logs enriquecidos, que luego utiliza un correlador para facilitar la detección y el análisis.`,
    },
    objectives: {
      fr: [
        'Automatiser la comparaison entre les journaux et les indicateurs de menace MISP',
        'Faire ressortir les connexions vers des IP malveillantes et les e-mails rejetés',
        'Produire des logs enrichis exploitables par un corrélateur',
      ],
      en: [
        'Automate the comparison between logs and MISP threat indicators',
        'Highlight connections to malicious IPs and rejected emails',
        'Produce enriched logs that a correlation engine can use',
      ],
      es: [
        'Automatizar la comparación entre los registros y los indicadores de amenaza de MISP',
        'Destacar las conexiones a IP maliciosas y los correos rechazados',
        'Generar logs enriquecidos utilizables por un correlador',
      ],
    },
    image: 'assets/projects/soar-shuffle-misp.webp',
    imageAlt: {
      fr: 'Schéma du début du processus Shuffle : récupération des adresses IP et e-mails depuis MISP, tri, puis création des requêtes Graylog',
      en: 'Diagram of the start of the Shuffle workflow: retrieving IP and email addresses from MISP, sorting them, then creating Graylog queries',
      es: 'Esquema del inicio del flujo de Shuffle: obtención de direcciones IP y correos desde MISP, clasificación y creación de consultas de Graylog',
    },
    tools: ['Shuffle', 'MISP', 'Graylog', 'Webhook.site'],
    keywords: ['SOAR', 'threat intelligence', 'automatisation', 'enrichissement', 'IOC', 'ENS de Lyon'],
  },
  {
    id: 'ia-analyse-logs',
    category: 'ai',
    origin: 'pro',
    team: 'solo',
    date: '2026-07',
    title: {
      fr: 'Analyse de logs assistée par intelligence artificielle',
      en: 'AI-assisted log analysis',
      es: 'Análisis de logs asistido por inteligencia artificial',
    },
    summary: {
      fr: 'Un outil qui permet d’interroger des journaux de sécurité en langage courant et de générer automatiquement des rapports d’analyse, grâce à une IA installée en local.',
      en: 'A tool for querying security logs in plain language and automatically generating analysis reports, powered by a locally hosted AI.',
      es: 'Una herramienta que permite consultar registros de seguridad en lenguaje corriente y generar automáticamente informes de análisis, gracias a una IA instalada en local.',
    },
    presentation: {
      fr: `Projet réalisé pendant mon stage à l’École Normale Supérieure de Lyon.

Analyser des milliers de lignes de journaux demande du temps et des requêtes techniques. J’ai conçu un outil qui s’appuie sur un modèle de langage (Qwen 72B) déployé localement avec Ollama : on pose une question en langage naturel, l’outil interroge la base de logs OpenSearch, puis génère automatiquement un rapport d’analyse utile à la rédaction de rapports forensic.

Le modèle fonctionnant en local, les journaux analysés n’ont pas besoin d’être envoyés à un service extérieur.`,
      en: `Project carried out during my internship at the École Normale Supérieure de Lyon.

Analysing thousands of log lines takes time and technical queries. I designed a tool built on a language model (Qwen 72B) deployed locally with Ollama: you ask a question in natural language, the tool queries the OpenSearch log database, then automatically generates an analysis report to support forensic reporting.

Because the model runs locally, the logs being analysed do not need to be sent to an external service.`,
      es: `Proyecto realizado durante mis prácticas en la École Normale Supérieure de Lyon.

Analizar miles de líneas de registros requiere tiempo y consultas técnicas. Diseñé una herramienta basada en un modelo de lenguaje (Qwen 72B) desplegado en local con Ollama: se formula una pregunta en lenguaje natural, la herramienta consulta la base de logs OpenSearch y genera automáticamente un informe de análisis útil para redactar informes forenses.

Como el modelo funciona en local, los registros analizados no necesitan enviarse a un servicio externo.`,
    },
    objectives: {
      fr: [
        'Déployer un modèle de langage en local avec Ollama',
        'Interroger une base OpenSearch en langage naturel',
        'Générer automatiquement des rapports d’analyse pour le forensic',
      ],
      en: [
        'Deploy a language model locally with Ollama',
        'Query an OpenSearch database in natural language',
        'Automatically generate analysis reports for forensics',
      ],
      es: [
        'Desplegar un modelo de lenguaje en local con Ollama',
        'Consultar una base OpenSearch en lenguaje natural',
        'Generar automáticamente informes de análisis para el análisis forense',
      ],
    },
    image: 'assets/projects/ia-analyse-logs.webp',
    imageAlt: {
      fr: 'Exécution de l’outil : 1 283 événements récupérés puis analysés par lots par le modèle Qwen2.5 72B',
      en: 'The tool running: 1,283 events retrieved, then analysed in batches by the Qwen2.5 72B model',
      es: 'Ejecución de la herramienta: 1283 eventos recuperados y analizados por lotes por el modelo Qwen2.5 72B',
    },
    tools: ['Ollama', 'OpenSearch', 'LLM', 'Qwen 72B'],
    keywords: ['IA', 'AI', 'analyse de logs', 'automatisation', 'forensic', 'langage naturel', 'ENS de Lyon'],
  },
  {
    id: 'graylog-normalisation-ecs',
    category: 'soc',
    origin: 'pro',
    team: 'solo',
    date: '2026-07',
    title: {
      fr: 'Normalisation des logs de sécurité sur Graylog',
      en: 'Normalising security logs in Graylog',
      es: 'Normalización de los logs de seguridad en Graylog',
    },
    summary: {
      fr: 'Harmoniser le format de tous les journaux de sécurité d’un établissement pour les rendre plus simples à analyser, avec documentation complète et tableaux de bord reconstruits.',
      en: 'Standardising the format of all of an organisation’s security logs to make them easier to analyse, with full documentation and rebuilt dashboards.',
      es: 'Unificar el formato de todos los registros de seguridad de una institución para facilitar su análisis, con documentación completa y paneles reconstruidos.',
    },
    presentation: {
      fr: `Projet réalisé pendant mon stage à l’École Normale Supérieure de Lyon.

Les journaux de sécurité proviennent de nombreuses sources, chacune avec son propre format, ce qui complique leur analyse. J’ai repris l’ensemble des règles de traitement des logs de sécurité de l’établissement pour les normaliser au format ECS (Elastic Common Schema), un standard commun.

J’ai mis en place un environnement de test dédié, documenté chaque règle (avant / après) et reconstruit les tableaux de bord de supervision.`,
      en: `Project carried out during my internship at the École Normale Supérieure de Lyon.

Security logs come from many sources, each with its own format, which makes them harder to analyse. I reworked all of the organisation’s security log processing rules to normalise them to ECS (Elastic Common Schema), a shared standard.

I set up a dedicated test environment, documented every rule (before / after) and rebuilt the monitoring dashboards.`,
      es: `Proyecto realizado durante mis prácticas en la École Normale Supérieure de Lyon.

Los registros de seguridad proceden de numerosas fuentes, cada una con su propio formato, lo que complica su análisis. Revisé todas las reglas de tratamiento de los logs de seguridad de la institución para normalizarlas al formato ECS (Elastic Common Schema), un estándar común.

Preparé un entorno de pruebas dedicado, documenté cada regla (antes / después) y reconstruí los paneles de supervisión.`,
    },
    objectives: {
      fr: [
        'Normaliser l’ensemble des règles de traitement au format ECS',
        'Valider les modifications dans un environnement de test dédié',
        'Documenter chaque règle (avant / après)',
        'Reconstruire les tableaux de bord de supervision',
      ],
      en: [
        'Normalise all processing rules to the ECS format',
        'Validate changes in a dedicated test environment',
        'Document every rule (before / after)',
        'Rebuild the monitoring dashboards',
      ],
      es: [
        'Normalizar todas las reglas de tratamiento al formato ECS',
        'Validar los cambios en un entorno de pruebas dedicado',
        'Documentar cada regla (antes / después)',
        'Reconstruir los paneles de supervisión',
      ],
    },
    image: 'assets/projects/graylog-normalisation-ecs.webp',
    imageAlt: {
      fr: 'Illustration : interface de recherche de Graylog, avec un graphique et une liste de journaux',
      en: 'Illustration: Graylog search interface, with a chart and a list of logs',
      es: 'Ilustración: interfaz de búsqueda de Graylog, con un gráfico y una lista de registros',
    },
    tools: ['Graylog', 'ECS', 'OpenSearch'],
    keywords: ['SOC', 'SIEM', 'supervision', 'normalisation', 'documentation', 'logs', 'ENS de Lyon'],
  },
  {
    id: 'messagerie-chiffree',
    category: 'dev',
    origin: 'ecole',
    team: 'team',
    date: '2026-04',
    title: {
      fr: 'Messagerie chiffrée de bout en bout, codée de zéro',
      en: 'End-to-end encrypted chat, built from scratch',
      es: 'Mensajería cifrada de extremo a extremo, programada desde cero',
    },
    summary: {
      fr: 'Une messagerie instantanée dont les messages restent illisibles pour quiconque les intercepte, avec des algorithmes de chiffrement programmés nous-mêmes.',
      en: 'An instant messaging app whose messages stay unreadable to anyone who intercepts them, using encryption algorithms we programmed ourselves.',
      es: 'Una mensajería instantánea cuyos mensajes son ilegibles para quien los intercepte, con algoritmos de cifrado programados por nosotros mismos.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé dans le cadre du cours de cryptographie à Guardia.

Nous avons développé une messagerie en temps réel, avec un serveur et une interface graphique, dans laquelle les messages circulent entièrement chiffrés sur le réseau. Même une personne qui intercepterait le trafic ne pourrait pas les lire.

Le système combine trois mécanismes : RSA pour échanger les clés de façon sûre à la connexion, AES pour chiffrer rapidement les messages, et SHA-256 pour vérifier qu’aucun message n’a été modifié. Ces algorithmes ont été programmés à partir de leurs principes mathématiques, sans bibliothèque de cryptographie existante, pour bien comprendre leur fonctionnement.`,
      en: `Team project carried out as part of the cryptography course at Guardia.

We built a real-time messaging app, with a server and a graphical interface, in which messages travel fully encrypted across the network. Even someone intercepting the traffic could not read them.

The system combines three mechanisms: RSA to exchange keys securely when connecting, AES to encrypt messages quickly, and SHA-256 to check that no message has been altered. These algorithms were programmed from their mathematical principles, without any existing cryptography library, to really understand how they work.`,
      es: `Proyecto en equipo realizado en el marco del curso de criptografía en Guardia.

Desarrollamos una mensajería en tiempo real, con un servidor y una interfaz gráfica, en la que los mensajes circulan totalmente cifrados por la red. Incluso alguien que interceptara el tráfico no podría leerlos.

El sistema combina tres mecanismos: RSA para intercambiar las claves de forma segura al conectarse, AES para cifrar rápidamente los mensajes y SHA-256 para comprobar que ningún mensaje ha sido modificado. Estos algoritmos se programaron a partir de sus principios matemáticos, sin ninguna biblioteca de criptografía existente, para comprender bien su funcionamiento.`,
    },
    objectives: {
      fr: [
        'Comprendre le chiffrement asymétrique (RSA) et symétrique (AES)',
        'Implémenter ces algorithmes sans bibliothèque de cryptographie',
        'Vérifier l’intégrité des messages avec SHA-256',
        'Développer un serveur et un client communiquant en réseau (TCP)',
      ],
      en: [
        'Understand asymmetric (RSA) and symmetric (AES) encryption',
        'Implement these algorithms without a cryptography library',
        'Check message integrity with SHA-256',
        'Develop a server and a client communicating over the network (TCP)',
      ],
      es: [
        'Comprender el cifrado asimétrico (RSA) y simétrico (AES)',
        'Implementar estos algoritmos sin biblioteca de criptografía',
        'Verificar la integridad de los mensajes con SHA-256',
        'Desarrollar un servidor y un cliente que se comunican en red (TCP)',
      ],
    },
    image: 'assets/projects/messagerie-chiffree.webp',
    imageAlt: {
      fr: 'Schéma de l’architecture cryptographique : RSA pour l’échange de clé, AES pour le chiffrement, SHA-256 pour la vérification',
      en: 'Diagram of the cryptographic architecture: RSA for key exchange, AES for encryption, SHA-256 for verification',
      es: 'Esquema de la arquitectura criptográfica: RSA para el intercambio de claves, AES para el cifrado, SHA-256 para la verificación',
    },
    tools: ['Python', 'RSA', 'AES', 'SHA-256', 'TCP', 'Tkinter'],
    keywords: ['cryptographie', 'chiffrement', 'chiffrement de bout en bout', 'réseau', 'messagerie', 'encryption'],
    github: 'https://github.com/Stims-cmd/MessagerieChiffre',
  },
  {
    id: 'gestion-de-crise',
    category: 'grc',
    origin: 'ecole',
    team: 'team',
    date: '2026-03',
    title: {
      fr: 'Gestion de crise cyber en cellule de crise',
      en: 'Cyber crisis management in a crisis unit',
      es: 'Gestión de crisis cibernética en una célula de crisis',
    },
    summary: {
      fr: 'Simulation en équipe d’une crise cyber : analyser la situation, organiser la prise de décision, planifier les actions et communiquer.',
      en: 'A team simulation of a cyber crisis: analysing the situation, organising decision-making, planning actions and communicating.',
      es: 'Simulación en equipo de una crisis cibernética: analizar la situación, organizar la toma de decisiones, planificar las acciones y comunicar.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé dans le cadre du module « Gestion de crise » à Guardia.

En équipe, nous avons travaillé en cellule de crise sur un scénario réaliste inspiré d’exercices de la Gendarmerie nationale. Il fallait analyser une situation complexe, identifier les risques et les impacts, puis organiser la gouvernance de la crise : qui décide et qui fait quoi.

Nous avons élaboré un plan d’actions pour maintenir puis reprendre l’activité (PCA / PRA) et géré la communication interne et externe, en suivant les référentiels ISO 22361 et ANSSI.`,
      en: `Team project carried out as part of the “Crisis management” module at Guardia.

As a team, we worked as a crisis unit on a realistic scenario inspired by French Gendarmerie exercises. We had to analyse a complex situation, identify risks and impacts, then organise crisis governance: who decides and who does what.

We drew up an action plan to keep the business running and then restore it (business continuity and disaster recovery plans) and handled internal and external communication, following the ISO 22361 and ANSSI frameworks.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Gestión de crisis» en Guardia.

En equipo, trabajamos como célula de crisis sobre un escenario realista inspirado en ejercicios de la Gendarmería francesa. Había que analizar una situación compleja, identificar los riesgos y los impactos y organizar la gobernanza de la crisis: quién decide y quién hace qué.

Elaboramos un plan de acción para mantener y después recuperar la actividad (planes de continuidad y de recuperación) y gestionamos la comunicación interna y externa, siguiendo los marcos ISO 22361 y ANSSI.`,
    },
    objectives: {
      fr: [
        'Analyser une situation de crise, ses risques et ses impacts',
        'Définir une gouvernance de crise',
        'Élaborer un plan d’actions de continuité et de reprise (PCA / PRA)',
        'Gérer la communication de crise interne et externe',
      ],
      en: [
        'Analyse a crisis situation, its risks and its impacts',
        'Define crisis governance',
        'Draw up a business continuity and recovery plan',
        'Manage internal and external crisis communication',
      ],
      es: [
        'Analizar una situación de crisis, sus riesgos y sus impactos',
        'Definir una gobernanza de crisis',
        'Elaborar un plan de continuidad y de recuperación',
        'Gestionar la comunicación de crisis interna y externa',
      ],
    },
    image: 'assets/projects/gestion-de-crise.webp',
    imageAlt: {
      fr: 'Principaux risques de la crise simulée, classés par niveau : fraude au virement, perte de confiance des clients, pression médiatique, fuite de données',
      en: 'Main risks of the simulated crisis, ranked by level: payment fraud, loss of customer trust, media pressure, data leak',
      es: 'Principales riesgos de la crisis simulada, ordenados por nivel: fraude por transferencia, pérdida de confianza de los clientes, presión mediática, fuga de datos',
    },
    tools: ['PCA / PRA', 'ISO 22361', 'ANSSI'],
    keywords: ['gestion de crise', 'analyse de risques', 'communication de crise', 'travail d’équipe', 'continuité d’activité', 'crisis'],
  },
  {
    id: 'osint-analyse-information',
    category: 'pentest',
    origin: 'ecole',
    team: 'team',
    date: '2026-03',
    title: {
      fr: 'Enquête en sources ouvertes (OSINT)',
      en: 'Open-source intelligence investigation (OSINT)',
      es: 'Investigación en fuentes abiertas (OSINT)',
    },
    summary: {
      fr: 'Étudier une organisation uniquement à partir d’informations publiques, vérifier leur fiabilité et en tirer une synthèse argumentée.',
      en: 'Studying an organisation using only public information, checking its reliability and producing a well-argued summary.',
      es: 'Estudiar una organización solo a partir de información pública, verificar su fiabilidad y elaborar una síntesis argumentada.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé dans le cadre du module « Techniques de base de la maîtrise de l’information » à Guardia.

L’OSINT consiste à rechercher et analyser des informations accessibles publiquement. Nous avons mené une étude structurée sur une organisation : collecte d’informations publiques, puis vérification de chacune (recoupement, datation, fiabilité de la source).

Le travail a abouti à une synthèse argumentée, avec la traçabilité de chaque source, dans le respect du cadre éthique et légal.`,
      en: `Team project carried out as part of the “Information control fundamentals” module at Guardia.

OSINT means searching for and analysing publicly available information. We conducted a structured study of an organisation: collecting public information, then verifying each item (cross-checking, dating, source reliability).

The work resulted in a well-argued summary with every source traceable, within the applicable ethical and legal framework.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Técnicas básicas de control de la información» en Guardia.

El OSINT consiste en buscar y analizar información accesible públicamente. Realizamos un estudio estructurado sobre una organización: recopilación de información pública y verificación de cada dato (contraste, datación, fiabilidad de la fuente).

El trabajo dio lugar a una síntesis argumentada, con la trazabilidad de cada fuente, respetando el marco ético y legal.`,
    },
    objectives: {
      fr: [
        'Collecter des informations publiques de façon structurée',
        'Vérifier chaque information (recoupement, datation, fiabilité)',
        'Rédiger une synthèse argumentée et sourcée',
        'Respecter le cadre éthique et légal',
      ],
      en: [
        'Collect public information in a structured way',
        'Verify each item (cross-checking, dating, reliability)',
        'Write a well-argued, sourced summary',
        'Respect the ethical and legal framework',
      ],
      es: [
        'Recopilar información pública de forma estructurada',
        'Verificar cada dato (contraste, datación, fiabilidad)',
        'Redactar una síntesis argumentada y con fuentes',
        'Respetar el marco ético y legal',
      ],
    },
    image: 'assets/projects/osint-analyse-information.webp',
    imageAlt: {
      fr: 'Les trois étapes de l’enquête : collecter, vérifier, synthétiser',
      en: 'The three steps of the investigation: collect, verify, summarise',
      es: 'Las tres etapas de la investigación: recopilar, verificar, sintetizar',
    },
    tools: ['OSINT'],
    keywords: ['veille', 'fact-checking', 'évaluation de sources', 'esprit critique', 'renseignement', 'sources ouvertes'],
  },
  {
    id: 'pentest-web-dvwa',
    category: 'pentest',
    origin: 'ecole',
    team: 'team',
    date: '2026-01',
    title: {
      fr: 'Tests d’intrusion web en environnement virtualisé',
      en: 'Web penetration testing in a virtual lab',
      es: 'Pruebas de intrusión web en un entorno virtualizado',
    },
    summary: {
      fr: 'Trouver et exploiter des failles dans une application web volontairement vulnérable, puis rédiger un rapport d’audit avec des recommandations.',
      en: 'Finding and exploiting flaws in a deliberately vulnerable web application, then writing an audit report with recommendations.',
      es: 'Encontrar y explotar fallos en una aplicación web deliberadamente vulnerable y redactar un informe de auditoría con recomendaciones.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé dans le cadre du module « Techniques de base de pentesting » à Guardia.

Dans un environnement virtualisé, nous avons utilisé une application web volontairement vulnérable (DVWA) pour apprendre à identifier et exploiter des failles courantes, comme l’injection SQL ou le cross-site scripting (XSS), en analysant les échanges entre le navigateur et le serveur.

Le projet s’est conclu par un audit de sécurité complet et la rédaction d’un rapport détaillé, avec des recommandations de correction.`,
      en: `Team project carried out as part of the “Penetration testing fundamentals” module at Guardia.

In a virtual lab, we used a deliberately vulnerable web application (DVWA) to learn how to identify and exploit common flaws such as SQL injection and cross-site scripting (XSS), by analysing the traffic between the browser and the server.

The project ended with a full security audit and a detailed report with remediation recommendations.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Técnicas básicas de pentesting» en Guardia.

En un entorno virtualizado, utilizamos una aplicación web deliberadamente vulnerable (DVWA) para aprender a identificar y explotar fallos comunes, como la inyección SQL o el cross-site scripting (XSS), analizando los intercambios entre el navegador y el servidor.

El proyecto concluyó con una auditoría de seguridad completa y la redacción de un informe detallado con recomendaciones de corrección.`,
    },
    objectives: {
      fr: [
        'Mettre en place un laboratoire de test virtualisé',
        'Identifier et exploiter des failles web (injection SQL, XSS)',
        'Analyser les requêtes HTTP',
        'Rédiger un rapport d’audit avec des recommandations',
      ],
      en: [
        'Set up a virtual test lab',
        'Identify and exploit web flaws (SQL injection, XSS)',
        'Analyse HTTP requests',
        'Write an audit report with recommendations',
      ],
      es: [
        'Montar un laboratorio de pruebas virtualizado',
        'Identificar y explotar fallos web (inyección SQL, XSS)',
        'Analizar las peticiones HTTP',
        'Redactar un informe de auditoría con recomendaciones',
      ],
    },
    image: 'assets/projects/pentest-web-dvwa.webp',
    imageAlt: {
      fr: 'Fiche d’une faille du rapport d’audit : probabilité 5 sur 5, impact 5 sur 5, risque 25 sur 25 et corrections proposées',
      en: 'Vulnerability sheet from the audit report: likelihood 5 out of 5, impact 5 out of 5, risk 25 out of 25 and proposed fixes',
      es: 'Ficha de un fallo del informe de auditoría: probabilidad 5 de 5, impacto 5 de 5, riesgo 25 de 25 y correcciones propuestas',
    },
    tools: ['Burp Suite', 'Kali Linux', 'VirtualBox', 'DVWA', 'Linux'],
    keywords: ['pentest', 'sécurité web', 'HTTP', 'méthodologie d’audit', 'injection SQL', 'XSS'],
  },
  {
    id: 'ot-iot-incidents',
    category: 'grc',
    origin: 'ecole',
    team: 'team',
    date: '2026-01',
    title: {
      fr: 'Cybersécurité industrielle : analyse d’incidents réels',
      en: 'Industrial cybersecurity: analysing real incidents',
      es: 'Ciberseguridad industrial: análisis de incidentes reales',
    },
    summary: {
      fr: 'Comprendre, à partir d’attaques réelles contre des sites industriels, comment elles se sont produites et comment s’en protéger.',
      en: 'Using real attacks on industrial sites to understand how they happened and how to defend against them.',
      es: 'Comprender, a partir de ataques reales contra instalaciones industriales, cómo se produjeron y cómo protegerse.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé dans le cadre du module « Introduction à la cybersécurité industrielle » à Guardia.

Nous avons étudié des incidents réels ayant touché des environnements industriels : Oldsmar (station de traitement de l’eau), Colonial Pipeline (oléoduc) et Norsk Hydro (production d’aluminium). L’objectif était d’identifier les vulnérabilités exploitées, les risques et les conséquences sur la continuité d’activité.

À partir de ces cas, nous avons proposé des mesures de sécurisation couvrant la prévention, la détection et la réponse, en nous appuyant sur les référentiels de l’ANSSI.`,
      en: `Team project carried out as part of the “Introduction to industrial cybersecurity” module at Guardia.

We studied real incidents that hit industrial environments: Oldsmar (water treatment plant), Colonial Pipeline (oil pipeline) and Norsk Hydro (aluminium production). The goal was to identify the vulnerabilities exploited, the risks and the impact on business continuity.

Based on these cases, we proposed security measures covering prevention, detection and response, drawing on ANSSI (French national cybersecurity agency) guidelines.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Introducción a la ciberseguridad industrial» en Guardia.

Estudiamos incidentes reales que afectaron a entornos industriales: Oldsmar (planta de tratamiento de agua), Colonial Pipeline (oleoducto) y Norsk Hydro (producción de aluminio). El objetivo era identificar las vulnerabilidades explotadas, los riesgos y las consecuencias para la continuidad de la actividad.

A partir de estos casos, propusimos medidas de seguridad que abarcan la prevención, la detección y la respuesta, basándonos en las guías de la ANSSI (agencia francesa de ciberseguridad).`,
    },
    objectives: {
      fr: [
        'Analyser des incidents réels en environnement OT / IoT',
        'Identifier les vulnérabilités, les risques et les impacts',
        'Proposer des mesures de prévention, de détection et de réponse',
        'S’appuyer sur les référentiels de l’ANSSI',
      ],
      en: [
        'Analyse real incidents in OT / IoT environments',
        'Identify vulnerabilities, risks and impacts',
        'Propose prevention, detection and response measures',
        'Draw on ANSSI guidelines',
      ],
      es: [
        'Analizar incidentes reales en entornos OT / IoT',
        'Identificar las vulnerabilidades, los riesgos y los impactos',
        'Proponer medidas de prevención, detección y respuesta',
        'Basarse en las guías de la ANSSI',
      ],
    },
    image: 'assets/projects/ot-iot-incidents.webp',
    imageAlt: {
      fr: 'Mesures préventives proposées à court, moyen et long terme',
      en: 'Proposed preventive measures for the short, medium and long term',
      es: 'Medidas preventivas propuestas a corto, medio y largo plazo',
    },
    tools: ['OT', 'IoT', 'ANSSI'],
    keywords: ['analyse de risques', 'cybersécurité industrielle', 'Colonial Pipeline', 'Norsk Hydro', 'Oldsmar', 'incident'],
  },
  {
    id: 'api-python-devsecops',
    category: 'cloud',
    origin: 'ecole',
    team: 'team',
    date: '2026-01',
    title: {
      fr: 'API Python sécurisée avec pipeline CI/CD',
      en: 'Secure Python API with a CI/CD pipeline',
      es: 'API segura en Python con pipeline de CI/CD',
    },
    summary: {
      fr: 'Développer une application Python testée et conteneurisée, dont chaque modification est vérifiée automatiquement, y compris sur le plan de la sécurité.',
      en: 'Building a tested, containerised Python application where every change is checked automatically, including for security.',
      es: 'Desarrollar una aplicación Python probada y en contenedores, en la que cada cambio se verifica automáticamente, también en materia de seguridad.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé dans le cadre du module « Programmation algorithmique sécurisée » à Guardia.

Nous avons développé une API REST en Python permettant de créer, lire, modifier et supprimer des données (CRUD), et intégrant des API externes. Le code est versionné avec Git et GitHub et vérifié par des tests automatisés (pytest).

L’application est conteneurisée avec Docker, et un pipeline CI/CD (GitHub Actions) contrôle automatiquement la qualité et la sécurité du code à chaque modification.`,
      en: `Team project carried out as part of the “Secure algorithmic programming” module at Guardia.

We developed a REST API in Python to create, read, update and delete data (CRUD), integrating external APIs. The code is versioned with Git and GitHub and checked by automated tests (pytest).

The application is containerised with Docker, and a CI/CD pipeline (GitHub Actions) automatically checks code quality and security on every change.`,
      es: `Proyecto en equipo realizado en el marco del módulo «Programación algorítmica segura» en Guardia.

Desarrollamos una API REST en Python que permite crear, leer, modificar y eliminar datos (CRUD) e integra API externas. El código se versiona con Git y GitHub y se verifica con pruebas automatizadas (pytest).

La aplicación se ejecuta en contenedores Docker y un pipeline de CI/CD (GitHub Actions) controla automáticamente la calidad y la seguridad del código en cada cambio.`,
    },
    objectives: {
      fr: [
        'Développer une API REST (CRUD) en Python',
        'Intégrer des API externes (JSON)',
        'Écrire des tests automatisés avec pytest',
        'Conteneuriser l’application avec Docker',
        'Automatiser les contrôles de qualité et de sécurité (CI/CD)',
      ],
      en: [
        'Develop a REST API (CRUD) in Python',
        'Integrate external APIs (JSON)',
        'Write automated tests with pytest',
        'Containerise the application with Docker',
        'Automate quality and security checks (CI/CD)',
      ],
      es: [
        'Desarrollar una API REST (CRUD) en Python',
        'Integrar API externas (JSON)',
        'Escribir pruebas automatizadas con pytest',
        'Ejecutar la aplicación en contenedores Docker',
        'Automatizar los controles de calidad y seguridad (CI/CD)',
      ],
    },
    image: 'assets/projects/api-python-devsecops.webp',
    imageAlt: {
      fr: 'Schéma du pipeline CI/CD : code versionné avec Git, tests pytest, contrôles de sécurité, puis conteneur Docker',
      en: 'Diagram of the CI/CD pipeline: code versioned with Git, pytest tests, security checks, then a Docker container',
      es: 'Esquema del pipeline CI/CD: código versionado con Git, pruebas pytest, controles de seguridad y contenedor Docker',
    },
    tools: ['Python', 'API REST', 'pytest', 'Docker', 'GitHub Actions', 'Git'],
    keywords: ['DevSecOps', 'DevOps', 'CI/CD', 'sécurité applicative', 'automatisation', 'conteneur'],
    github: 'https://github.com/Stims-cmd/API-RPG-Taverne',
  },
  {
    id: 'cyberfolio-full-stack',
    category: 'dev',
    origin: 'ecole',
    team: 'team',
    date: '2025-12',
    title: {
      fr: 'Application web full stack sécurisée (Cyberfolio)',
      en: 'Secure full-stack web application (Cyberfolio)',
      es: 'Aplicación web full stack segura (Cyberfolio)',
    },
    summary: {
      fr: 'Développer en équipe un site web complet (interface, serveur, base de données) protégé contre les attaques web les plus courantes.',
      en: 'Building a complete website as a team (interface, server, database) protected against the most common web attacks.',
      es: 'Desarrollar en equipo un sitio web completo (interfaz, servidor, base de datos) protegido contra los ataques web más comunes.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé à Guardia.

Nous avons développé une application web complète : l’interface visible par l’utilisateur (frontend), la partie serveur (backend), une base de données et une API.

L’application intègre des mécanismes de protection contre les vulnérabilités web courantes : mots de passe hachés, double authentification via Discord et vérification des mots de passe compromis grâce à l’API Have I Been Pwned.`,
      en: `Team project carried out at Guardia.

We developed a complete web application: the user-facing interface (frontend), the server side (backend), a database and an API.

The application includes protection mechanisms against common web vulnerabilities: hashed passwords, two-factor authentication via Discord and a check for compromised passwords using the Have I Been Pwned API.`,
      es: `Proyecto en equipo realizado en Guardia.

Desarrollamos una aplicación web completa: la interfaz visible para el usuario (frontend), la parte del servidor (backend), una base de datos y una API.

La aplicación integra mecanismos de protección contra las vulnerabilidades web más comunes: contraseñas con hash, doble autenticación mediante Discord y comprobación de contraseñas comprometidas con la API Have I Been Pwned.`,
    },
    objectives: {
      fr: [
        'Développer une application web full stack en équipe',
        'Concevoir la base de données et l’API REST',
        'Protéger l’application contre les vulnérabilités web courantes',
      ],
      en: [
        'Build a full-stack web application as a team',
        'Design the database and the REST API',
        'Protect the application against common web vulnerabilities',
      ],
      es: [
        'Desarrollar en equipo una aplicación web full stack',
        'Diseñar la base de datos y la API REST',
        'Proteger la aplicación contra las vulnerabilidades web comunes',
      ],
    },
    image: 'assets/projects/cyberfolio-full-stack.webp',
    imageAlt: {
      fr: 'Schéma de l’application : interface, API REST en PHP et base MySQL, avec ses protections de connexion',
      en: 'Diagram of the application: interface, PHP REST API and MySQL database, with its login protections',
      es: 'Esquema de la aplicación: interfaz, API REST en PHP y base de datos MySQL, con sus protecciones de acceso',
    },
    tools: ['HTML', 'CSS', 'PHP', 'MySQL', 'API REST'],
    keywords: ['développement full stack', 'sécurité web', 'travail d’équipe', 'base de données', 'double authentification', 'Have I Been Pwned', 'NosPortfolios'],
    github: 'https://github.com/RaphaelRoumezin/projet-ue2-2-grp4a',
  },
  {
    id: 'reseau-siem',
    category: 'network',
    origin: 'ecole',
    team: 'team',
    date: '2025-11',
    title: {
      fr: 'Sécurisation d’un réseau et supervision SIEM',
      en: 'Network hardening and SIEM monitoring',
      es: 'Protección de una red y supervisión SIEM',
    },
    summary: {
      fr: 'Déployer et sécuriser en équipe un réseau virtualisé : filtrage, proxy, supervision des événements de sécurité et recherche de vulnérabilités.',
      en: 'Deploying and securing a virtualised network as a team: filtering, proxy, security event monitoring and vulnerability scanning.',
      es: 'Desplegar y proteger en equipo una red virtualizada: filtrado, proxy, supervisión de eventos de seguridad y búsqueda de vulnerabilidades.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé à Guardia.

Nous avons déployé une infrastructure réseau virtualisée, puis renforcé sa sécurité : filtrage réseau avec le pare-feu OPNsense, proxy SSL (Squid) pour contrôler le trafic web, et analyse de vulnérabilités.

Un SIEM (Wazuh) centralise les événements de sécurité afin de repérer les comportements suspects.`,
      en: `Team project carried out at Guardia.

We deployed a virtualised network infrastructure, then strengthened its security: network filtering with the OPNsense firewall, an SSL proxy (Squid) to control web traffic, and vulnerability analysis.

A SIEM (Wazuh) centralises security events to spot suspicious behaviour.`,
      es: `Proyecto en equipo realizado en Guardia.

Desplegamos una infraestructura de red virtualizada y reforzamos su seguridad: filtrado de red con el cortafuegos OPNsense, proxy SSL (Squid) para controlar el tráfico web y análisis de vulnerabilidades.

Un SIEM (Wazuh) centraliza los eventos de seguridad para detectar comportamientos sospechosos.`,
    },
    objectives: {
      fr: [
        'Déployer une infrastructure réseau virtualisée',
        'Mettre en place le filtrage réseau et un proxy SSL',
        'Superviser la sécurité avec un SIEM',
        'Analyser les vulnérabilités de l’infrastructure',
      ],
      en: [
        'Deploy a virtualised network infrastructure',
        'Set up network filtering and an SSL proxy',
        'Monitor security with a SIEM',
        'Analyse the infrastructure’s vulnerabilities',
      ],
      es: [
        'Desplegar una infraestructura de red virtualizada',
        'Implantar el filtrado de red y un proxy SSL',
        'Supervisar la seguridad con un SIEM',
        'Analizar las vulnerabilidades de la infraestructura',
      ],
    },
    image: 'assets/projects/reseau-siem.webp',
    imageAlt: {
      fr: 'Schéma du réseau : pare-feu, proxy Squid, serveur Active Directory, SIEM Wazuh et postes clients',
      en: 'Network diagram: firewall, Squid proxy, Active Directory server, Wazuh SIEM and client computers',
      es: 'Esquema de la red: cortafuegos, proxy Squid, servidor Active Directory, SIEM Wazuh y equipos cliente',
    },
    tools: ['OPNsense', 'Wazuh', 'Squid', 'Proxy SSL', 'SIEM'],
    keywords: ['sécurité réseau', 'administration réseau', 'pare-feu', 'supervision', 'firewall'],
  },
  {
    id: 'reseau-entreprise',
    category: 'network',
    origin: 'ecole',
    team: 'team',
    date: '2025-10',
    title: {
      fr: 'Déploiement d’une infrastructure réseau d’entreprise',
      en: 'Deploying an enterprise network infrastructure',
      es: 'Despliegue de una infraestructura de red empresarial',
    },
    summary: {
      fr: 'Concevoir et déployer en équipe le réseau virtualisé d’une entreprise, découpé en zones et sécurisé, avec ses services essentiels.',
      en: 'Designing and deploying a company’s virtualised network as a team, split into zones and secured, with its core services.',
      es: 'Diseñar y desplegar en equipo la red virtualizada de una empresa, dividida en zonas y protegida, con sus servicios esenciales.',
    },
    presentation: {
      fr: `Projet d’équipe réalisé à Guardia.

Nous avons conçu et déployé une infrastructure réseau d’entreprise virtualisée. Le réseau est segmenté, c’est-à-dire découpé en zones séparées, et protégé par le pare-feu OPNsense.

Nous avons également mis en place les services essentiels d’une entreprise sur des serveurs Windows Server et Linux : annuaire Active Directory, DNS et DHCP.`,
      en: `Team project carried out at Guardia.

We designed and deployed a virtualised enterprise network infrastructure. The network is segmented, meaning split into separate zones, and protected by the OPNsense firewall.

We also set up a company’s core services on Windows Server and Linux servers: Active Directory, DNS and DHCP.`,
      es: `Proyecto en equipo realizado en Guardia.

Diseñamos y desplegamos una infraestructura de red empresarial virtualizada. La red está segmentada, es decir, dividida en zonas separadas, y protegida por el cortafuegos OPNsense.

También implantamos los servicios esenciales de una empresa en servidores Windows Server y Linux: Active Directory, DNS y DHCP.`,
    },
    objectives: {
      fr: [
        'Concevoir une architecture réseau segmentée',
        'Déployer et configurer le pare-feu OPNsense',
        'Mettre en place Active Directory, DNS et DHCP',
        'Mener un projet d’infrastructure en équipe',
      ],
      en: [
        'Design a segmented network architecture',
        'Deploy and configure the OPNsense firewall',
        'Set up Active Directory, DNS and DHCP',
        'Run an infrastructure project as a team',
      ],
      es: [
        'Diseñar una arquitectura de red segmentada',
        'Desplegar y configurar el cortafuegos OPNsense',
        'Implantar Active Directory, DNS y DHCP',
        'Llevar a cabo un proyecto de infraestructura en equipo',
      ],
    },
    image: 'assets/projects/reseau-entreprise.webp',
    imageAlt: {
      fr: 'Schéma du réseau : un pare-feu OPNsense relie Internet à trois zones, DMZ, administration et clients',
      en: 'Network diagram: an OPNsense firewall connects the internet to three zones, DMZ, administration and clients',
      es: 'Esquema de la red: un cortafuegos OPNsense conecta Internet con tres zonas, DMZ, administración y clientes',
    },
    tools: ['OPNsense', 'Active Directory', 'DNS', 'DHCP', 'Windows Server', 'Linux'],
    keywords: ['administration réseau', 'segmentation', 'travail d’équipe', 'pare-feu', 'firewall'],
  },
  {
    id: 'algosecure-plugin-python',
    category: 'dev',
    origin: 'pro',
    team: 'solo',
    date: '2024-07',
    title: {
      fr: 'Plugin Python pour une plateforme d’analyse d’attaques externes',
      en: 'Python plugin for an external attack analysis platform',
      es: 'Plugin en Python para una plataforma de análisis de ataques externos',
    },
    summary: {
      fr: 'Pendant mon stage chez AlgoSecure, développement d’un module ajouté à leur plateforme d’analyse des attaques venant de l’extérieur.',
      en: 'During my internship at AlgoSecure, developing a module added to their platform for analysing external attacks.',
      es: 'Durante mis prácticas en AlgoSecure, desarrollo de un módulo añadido a su plataforma de análisis de ataques externos.',
    },
    presentation: {
      fr: `Projet réalisé pendant mon stage chez AlgoSecure, à Villeurbanne.

Après avoir réalisé le CTF de recrutement de l’entreprise, un challenge de pentest web, j’ai développé un plugin en Python, intégré à leur plateforme d’analyse d’attaques externes.`,
      en: `Project carried out during my internship at AlgoSecure in Villeurbanne.

After completing the company’s recruitment CTF, a web pentesting challenge, I developed a Python plugin that was added to their external attack analysis platform.`,
      es: `Proyecto realizado durante mis prácticas en AlgoSecure, en Villeurbanne.

Tras realizar el CTF de selección de la empresa, un reto de pentest web, desarrollé un plugin en Python integrado en su plataforma de análisis de ataques externos.`,
    },
    objectives: {
      fr: [
        'Réaliser le CTF de recrutement de l’entreprise (pentest web)',
        'Développer un plugin en Python',
        'L’intégrer à une plateforme existante',
      ],
      en: [
        'Complete the company’s recruitment CTF (web pentesting)',
        'Develop a Python plugin',
        'Integrate it into an existing platform',
      ],
      es: [
        'Realizar el CTF de selección de la empresa (pentest web)',
        'Desarrollar un plugin en Python',
        'Integrarlo en una plataforma existente',
      ],
    },
    image: 'assets/projects/algosecure-plugin-python.webp',
    imageAlt: {
      fr: 'Logo d’AlgoSecure',
      en: 'AlgoSecure logo',
      es: 'Logotipo de AlgoSecure',
    },
    tools: ['Python', 'HTML', 'JSON', 'Linux'],
    keywords: ['pentest', 'développement', 'plugin', 'CTF', 'AlgoSecure'],
  },
];
