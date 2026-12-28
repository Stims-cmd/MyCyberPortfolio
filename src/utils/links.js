/**
 * Normalise une URL externe saisie dans la configuration :
 * 'www.linkedin.com/in/x' → 'https://www.linkedin.com/in/x'.
 * Refuse tout autre schéma (javascript:, data:…). Retourne null si inutilisable.
 */
export function externalUrl(value) {
  if (typeof value !== 'string') return null;
  const v = value.trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return null; // autre schéma : refusé
  if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(v)) return `https://${v.replace(/^\/+/, '')}`;
  return null;
}

/** Lien mailto: à partir d'une adresse simple, ou null. */
export function mailtoUrl(email) {
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return null;
  return `mailto:${email.trim()}`;
}
