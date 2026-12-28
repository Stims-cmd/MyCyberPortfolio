export const FALLBACK_LANGUAGE = 'fr';

/**
 * Renvoie la version d'un champ traduit ({ fr, en, es }) dans la langue
 * demandée, avec repli vers le français puis vers la première valeur trouvée.
 * Une simple chaîne (ou un tableau) est renvoyée telle quelle.
 */
export function localize(value, lang, fallback = '') {
  if (value == null) return fallback;
  if (typeof value === 'string' || Array.isArray(value)) return value;
  if (typeof value === 'object') {
    if (value[lang] != null) return value[lang];
    if (value[FALLBACK_LANGUAGE] != null) return value[FALLBACK_LANGUAGE];
    const first = Object.values(value).find((v) => v != null);
    if (first != null) return first;
  }
  return fallback;
}

/**
 * Typographie française : remplace l'espace ordinaire avant : ; ! ? » et
 * après « par une espace fine insécable, pour éviter un retour à la ligne
 * malvenu (« web\n: audit »). Appliqué uniquement aux textes en français.
 */
export function frenchSpacing(value) {
  if (typeof value === 'string') {
    return value.replace(/ ([:;!?»])/g, '\u202F$1').replace(/« /g, '«\u202F');
  }
  if (Array.isArray(value)) return value.map(frenchSpacing);
  return value;
}

/** Lit une clé pointée ('nav.projects') dans un dictionnaire imbriqué. */
export function getPath(dict, key) {
  return key.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), dict);
}

/** Remplace les variables {name} d'une chaîne. */
export function interpolate(str, vars) {
  if (!vars || typeof str !== 'string') return str;
  return str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? String(vars[k]) : m));
}

/**
 * Formate 'AAAA-MM' en « septembre 2027 » / « September 2027 » / « septiembre de 2027 ».
 * Une année seule ('AAAA') est affichée telle quelle.
 */
export function formatMonth(yyyyMm, lang) {
  if (!yyyyMm) return '';
  const [y, m] = String(yyyyMm).split('-').map(Number);
  if (y && !m) return String(y);
  if (!y || !m) return String(yyyyMm);
  try {
    return new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1));
  } catch {
    return String(yyyyMm);
  }
}
