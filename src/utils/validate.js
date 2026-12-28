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
        title: p.title,
        summary: asText(p.summary),
        presentation: asText(p.presentation),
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
  return uniqueById(normalized, 'Projets');
}

export function normalizeCertifications(list) {
  const normalized = asArray(list)
    .filter((c) => {
      if (!c || !c.id || !asText(c.name) || !c.issuer) {
        warn('Certification ignorée (id, nom ou organisme manquant) :', c);
        return false;
      }
      return true;
    })
    .map((c) => ({
      id: String(c.id),
      name: c.name,
      issuer: String(c.issuer),
      logo: typeof c.logo === 'string' && c.logo ? c.logo : null,
      issued: c.issued || null,
      expires: c.expires || null,
      verifyUrl: asUrl(c.verifyUrl),
      description: asText(c.description),
      featured: c.featured !== false,
    }));
  return uniqueById(normalized, 'Certifications');
}

export function normalizeSkills(list, max) {
  const normalized = asArray(list)
    .filter((s) => s && s.id)
    .map((s) => {
      let level = null;
      if (s.level != null) {
        const n = Number(s.level);
        if (Number.isFinite(n) && n >= 0 && n <= max) level = n;
        else warn(`Compétence « ${s.id} » : niveau hors échelle (0–${max}), ignoré.`);
      }
      return { id: String(s.id), category: s.category ?? s.id, level, items: asArray(s.items) };
    });
  return uniqueById(normalized, 'Compétences');
}

export function normalizeExperience(list) {
  const normalized = asArray(list)
    .filter((e) => {
      if (!e || !e.id || !asText(e.title)) {
        warn('Entrée de parcours ignorée (id ou titre manquant) :', e);
        return false;
      }
      return true;
    })
    .map((e) => ({
      id: String(e.id),
      type: e.type === 'experience' ? 'experience' : 'education',
      title: e.title,
      organization: e.organization ? String(e.organization) : null,
      location: e.location ? String(e.location) : null,
      start: e.start || null,
      end: e.end || null,
      description: asText(e.description),
      modules: asArray(e.modules),
    }))
    // Plus récent en premier.
    .sort((a, b) => String(b.start ?? '').localeCompare(String(a.start ?? '')));
  return uniqueById(normalized, 'Parcours');
}
