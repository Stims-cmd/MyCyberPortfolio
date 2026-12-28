import { localize } from './localize.js';

/** Minuscules, sans accents, espaces normalisés : « Réseau » → « reseau ». */
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Texte indexé d'un projet pour une langue : titre, description courte,
 * présentation, objectifs, catégorie, outils et mots-clés.
 * Les libellés de catégorie sont inclus dans toutes les langues pour qu'une
 * recherche « network » fonctionne aussi en français.
 */
export function projectHaystack(project, lang, categoriesById) {
  const category = categoriesById[project.category];
  const objectives = localize(project.objectives, lang, []);
  return normalizeText(
    [
      localize(project.title, lang),
      localize(project.summary, lang),
      localize(project.presentation, lang),
      ...(Array.isArray(objectives) ? objectives : []),
      ...(category ? Object.values(category.label) : []),
      ...project.tools,
      ...project.keywords,
    ].join(' \u2022 '),
  );
}

/**
 * Filtre les projets : un projet est affiché s'il appartient à l'une des
 * catégories sélectionnées (aucune sélection = toutes) ET s'il contient
 * chacun des mots de la recherche.
 */
export function filterProjects(projects, { query = '', categories = [], lang, categoriesById }) {
  const terms = normalizeText(query).split(' ').filter(Boolean);
  const selected = new Set(categories);
  return projects.filter((p) => {
    if (selected.size && !selected.has(p.category)) return false;
    if (!terms.length) return true;
    const haystack = projectHaystack(p, lang, categoriesById);
    return terms.every((term) => haystack.includes(term));
  });
}
