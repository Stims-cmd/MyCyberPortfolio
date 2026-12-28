/**
 * Accès à GSAP, chargé à la demande dans un fichier séparé : il n'alourdit
 * pas le premier affichage, et n'est jamais téléchargé si les animations
 * sont désactivées. Les animations sont un bonus : le site reste entièrement
 * utilisable si elles ne se lancent pas.
 */

/**
 * Les animations ne sont jouées que si le visiteur n'a pas demandé à réduire
 * les mouvements, n'est pas en mode « économie de données » et que l'appareil
 * n'est pas manifestement peu puissant.
 */
export function motionAllowed() {
  if (typeof window === 'undefined') return false;
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return false;
  if (navigator.connection?.saveData) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false;
  return true;
}

let pending = null;
let loaded = null;

/** Charge GSAP + ScrollTrigger. Résout `null` si les animations sont désactivées ou en cas d'échec. */
export function loadMotion() {
  if (!motionAllowed()) return Promise.resolve(null);
  pending ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
    .then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      loaded = { gsap, ScrollTrigger };
      return loaded;
    })
    .catch(() => null);
  return pending;
}

/** GSAP s'il est déjà chargé (et les animations autorisées), sinon null. */
export function getMotion() {
  return loaded && motionAllowed() ? loaded : null;
}
