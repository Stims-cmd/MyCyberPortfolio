/**
 * Construit l'URL d'un fichier de public/ en tenant compte du chemin de base
 * (ex. '/MyCyberPortfolio/' sur GitHub Pages). Les URL absolues sont conservées.
 * Retourne null si aucun chemin n'est fourni.
 */
export function assetUrl(path) {
  if (!path) return null;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}
