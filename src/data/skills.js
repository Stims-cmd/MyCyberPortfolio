/**
 * Compétences affichées dans le diagramme radar.
 *
 * `level` : niveau de 0 à `scale.max`, ou `null` tant qu'il n'est PAS FOURNI.
 * Ne jamais renseigner un niveau qui ne reflète pas la réalité.
 * Tant qu'un niveau vaut `null`, le radar affiche un état neutre.
 *
 * `items` : liste textuelle accessible des compétences de la thématique
 * (outils, notions), affichée à côté du radar.
 */
export const scale = {
  max: 4,
  // Libellés des paliers (légende du radar), dans src/translations/ : skills.levels.1..4
};

export const skills = [
  { id: 'network', category: 'network', level: null, items: [] },
  { id: 'soc', category: 'soc', level: null, items: [] },
  { id: 'pentest', category: 'pentest', level: null, items: [] },
  { id: 'ai', category: 'ai', level: null, items: [] },
  { id: 'systems', category: 'systems', level: null, items: [] },
  { id: 'cloud', category: 'cloud', level: null, items: [] },
];
