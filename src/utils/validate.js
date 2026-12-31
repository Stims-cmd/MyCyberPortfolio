/**
 * Normalisation des données : complète les champs manquants par des valeurs
 * par défaut sûres et écarte les entrées inutilisables, pour qu'une donnée
 * incomplète ne casse jamais l'affichage. Les problèmes sont signalés dans
 * la console en développement uniquement.
 */
import { categories, origins } from '../data/categories.js';

const isDev = import.meta.env.DEV;
const warn = (...args) => {
  if (isDev) console.warn('[données]', ...args);
};

const categoryIds = new Set(categories.map((c) => c.id));
const asArray = (v) => (Array.isArray(v) ? v.filter((x) => x != null && x !== '') : []);
const asText = (v) => (v && (typeof v === 'string' || typeof v === 'object') ? v : null);
const asUrl = (v) => (typeof v === 'string' && /^https?:\/\//.test(v) ? v : null);

/** Supprime les doublons d'id en gardant la première occurrence. */
function uniqueById(list, label) {
  const seen = new Set();
  return list.filter((item) => {
    if (seen.has(item.id)) {
      warn(`${label} : id en double « ${item.id} », entrée ignorée.`);
      return false;
    }
    seen.add(item.id);
    return true;
  });
}

export function normalizeProjects(list, { includeDemo = isDev } = {}) {
  const normalized = asArray(list)
    .filter((p) => {
      if (!p || !p.id || !asText(p.title)) {
        warn('Projet ignoré (id ou titre manquant) :', p);
        return false;
      }
      return includeDemo || !p.demo;
    })
    .map((p) => {
      if (!categoryIds.has(p.category)) warn(`Projet « ${p.id} » : catégorie inconnue « ${p.category} ».`);
      if (!origins.includes(p.origin)) warn(`Projet « ${p.id} » : provenance invalide « ${p.origin} ».`);
      return {
        id: String(p.id),
        slug: p.slug || String(p.id),
        demo: Boolean(p.demo),
        category: categoryIds.has(p.category) ? p.category : null,
        origin: origins.includes(p.origin) ? p.origin : null,
        date: /^\d{4}(-\d{2})?$/.test(p.date) ? p.date : null,
        ongoing: Boolean(p.ongoing),
        team: ['solo', 'team'].includes(p.team) ? p.team : null,
        title: p.title,
        summary: asText(p.summary),
        presentation: asText(p.presentation),
        role: asText(p.role),
        objectives: p.objectives && typeof p.objectives === 'object' ? p.objectives : null,
        tools: asArray(p.tools).map(String),
        keywords: asArray(p.keywords).map(String),
        image: typeof p.image === 'string' && p.image ? p.image : null,
        imageAlt: asText(p.imageAlt),
        github: asUrl(p.github),
        links: asArray(p.links)
          .filter((l) => asUrl(l?.url))
          .map((l) => ({ label: asText(l.label) ?? l.url, url: l.url })),
      };
    });
  // L'ordre du fichier est conservé (du plus récent au plus ancien) ; on signale les incohérences.
  const dated = normalized.filter((p) => p.date && !p.ongoing);
  dated.forEach((p, i) => {
    if (i > 0 && p.date > dated[i - 1].date) {
      warn(`Projet « ${p.id} » (${p.date}) : plus récent que « ${dated[i - 1].id} », à remonter dans la liste.`);
    }
  });
  return uniqueById(normalized, 'Projets');
}

export function normalizeCertifications(list, { includeDemo = isDev } = {}) {
  const normalized = asArray(list)
    .filter((c) => {
      if (!c || !c.id || !asText(c.name) || !c.issuer) {
        warn('Certification ignorée (id, nom ou organisme manquant) :', c);
        return false;
      }
      return includeDemo || !c.demo;
    })
    .map((c) => ({
      id: String(c.id),
      demo: Boolean(c.demo),
      name: c.name,
      issuer: String(c.issuer),
      logo: typeof c.logo === 'string' && c.logo ? c.logo : null,
      issued: c.issued || null,
      expires: c.expires || null,
      verifyUrl: asUrl(c.verifyUrl),
      description: asText(c.description),
      status: c.status === 'preparing' ? 'preparing' : 'obtained',
      target: c.target || null,
      // Seules les certifications obtenues peuvent figurer sous le hero.
      featured: c.featured !== false && c.status !== 'preparing',
    }));
  return uniqueById(normalized, 'Certifications');
}

const asLevel = (value, max, id) => {
  if (value == null) return null;
  const n = Number(value);
  if (Number.isFinite(n) && n >= 0 && n <= max) return n;
  warn(`Compétence « ${id} » : niveau hors échelle (0–${max}), ignoré.`);
  return null;
};

/**
 * Les valeurs `demo` d'une compétence ne servent qu'en développement, et
 * uniquement si le vrai niveau n'est pas renseigné. Elles sont alors marquées
 * `demo: true` pour être signalées comme telles à l'écran.
 */
export function normalizeSkills(list, max, { includeDemo = isDev } = {}) {
  const normalized = asArray(list)
    .filter((s) => s && s.id)
    .map((s) => {
      const id = String(s.id);
      const level = asLevel(s.level, max, id);
      const items = asArray(s.items);
      const useDemo = includeDemo && level == null && items.length === 0 && s.demo;
      return {
        id,
        category: s.category ?? s.id,
        level: useDemo ? asLevel(s.demo.level, max, id) : level,
        items: useDemo ? asArray(s.demo.items) : items,
        demo: Boolean(useDemo),
      };
    });
  return uniqueById(normalized, 'Compétences');
}

export function normalizeExperience(list, { includeDemo = isDev } = {}) {
  const normalized = asArray(list)
    .filter((e) => {
      if (!e || !e.id || !asText(e.title)) {
        warn('Entrée de parcours ignorée (id ou titre manquant) :', e);
        return false;
      }
      return includeDemo || !e.demo;
    })
    .map((e) => ({
      id: String(e.id),
      demo: Boolean(e.demo),
      type: ['experience', 'achievement'].includes(e.type) ? e.type : 'education',
      title: e.title,
      organization: e.organization ? String(e.organization) : null,
      location: e.location ? String(e.location) : null,
      start: e.start || null,
      end: e.end || null,
      description: asText(e.description),
      highlights: asArray(e.highlights),
      modules: asArray(e.modules),
      review: asText(e.review?.quote)
        ? {
            quote: e.review.quote,
            author: asText(e.review.author),
            source: asText(e.review.source),
            url: asUrl(e.review.url),
          }
        : null,
    }))
    // Plus récent en premier.
    .sort((a, b) => String(b.start ?? '').localeCompare(String(a.start ?? '')));
  return uniqueById(normalized, 'Parcours');
}
