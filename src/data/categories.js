/**
 * Catégories de projets. L'`id` est stable : il est référencé par
 * projects.js et skills.js. Pour ajouter une catégorie, ajoutez une entrée.
 */
export const categories = [
  { id: 'network', label: { fr: 'Réseau & Infrastructure', en: 'Network & Infrastructure', es: 'Redes e infraestructura' } },
  { id: 'soc', label: { fr: 'SOC & Blue Team', en: 'SOC & Blue Team', es: 'SOC y Blue Team' } },
  { id: 'pentest', label: { fr: 'Pentest & Red Team', en: 'Pentest & Red Team', es: 'Pentest y Red Team' } },
  { id: 'ai', label: { fr: 'Intelligence artificielle', en: 'Artificial intelligence', es: 'Inteligencia artificial' } },
  { id: 'systems', label: { fr: 'Systèmes & Linux', en: 'Systems & Linux', es: 'Sistemas y Linux' } },
  { id: 'dev', label: { fr: 'Développement & Automatisation', en: 'Development & Automation', es: 'Desarrollo y automatización' } },
  { id: 'cloud', label: { fr: 'Cloud & DevSecOps', en: 'Cloud & DevSecOps', es: 'Cloud y DevSecOps' } },
  { id: 'grc', label: { fr: 'Gouvernance & GRC', en: 'Governance & GRC', es: 'Gobernanza y GRC' } },
];

/** Provenances possibles d'un projet (libellés dans src/translations/). */
export const origins = ['pro', 'perso', 'ecole'];
