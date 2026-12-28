/**
 * Compétences affichées dans le diagramme radar.
 *
 * `level` : niveau de 0 à `scale.max`, ou `null` tant qu'il n'est PAS FOURNI.
 * Ne jamais renseigner un niveau qui ne reflète pas la réalité.
 * Tant qu'un niveau vaut `null`, le radar affiche un état neutre.
 *
 * `items` : liste textuelle accessible des compétences de la thématique
 * (outils, notions), affichée à côté du radar. Chaîne simple ou { fr, en, es }.
 *
 * ⚠️ `demo` : VALEURS FICTIVES DE DÉMONSTRATION, utilisées uniquement en
 * développement (`npm run dev`) tant que `level` et `items` sont vides, et
 * signalées à l'écran comme telles. Elles ne sont jamais publiées : le site
 * compilé affiche un état neutre. Supprimez-les une fois les vrais niveaux saisis.
 */
export const scale = {
  max: 4,
  // Libellés des paliers (légende du radar), dans src/translations/ : skills.levels.1..4
};

const demo = (level, items) => ({ level, items });

export const skills = [
  { id: 'network', category: 'network', level: null, items: [], demo: demo(3, ['[Démo] Outil A', '[Démo] Notion B']) },
  { id: 'soc', category: 'soc', level: null, items: [], demo: demo(2, ['[Démo] Outil C']) },
  { id: 'pentest', category: 'pentest', level: null, items: [], demo: demo(2, ['[Démo] Outil D', '[Démo] Notion E']) },
  { id: 'ai', category: 'ai', level: null, items: [], demo: demo(1, ['[Démo] Notion F']) },
  { id: 'systems', category: 'systems', level: null, items: [], demo: demo(3, ['[Démo] Outil G']) },
  { id: 'cloud', category: 'cloud', level: null, items: [], demo: demo(1, ['[Démo] Notion H']) },
];
