import { useEffect } from 'react';
import { loadMotion } from '../utils/motion.js';

/**
 * Animations d'apparition au défilement, déclarées dans le HTML :
 *  - data-reveal : l'élément glisse légèrement et apparaît en entrant à l'écran ;
 *  - data-reveal-item : idem, en cascade avec ses voisins (cartes, blocs, listes).
 * Chaque animation n'est jouée qu'une fois. Les éléments déjà visibles au moment
 * où GSAP est prêt ne sont pas animés (aucun clignotement).
 * L'intro du hero est en CSS (Hero.module.css) pour ne pas dépendre de GSAP.
 */
export function useScrollAnimations() {
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    loadMotion().then((motion) => {
      if (cancelled || !motion) return;
      const { gsap, ScrollTrigger } = motion;
      const belowFold = (el) => el.getBoundingClientRect().top > window.innerHeight;

      const ctx = gsap.context(() => {
        gsap.utils
          .toArray('[data-reveal]')
          .filter(belowFold)
          .forEach((el) => {
            gsap.from(el, {
              y: 28,
              autoAlpha: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            });
          });

        const items = gsap.utils.toArray('[data-reveal-item]').filter(belowFold);
        if (items.length) {
          gsap.set(items, { y: 24, autoAlpha: 0 });
          ScrollTrigger.batch(items, {
            start: 'top 92%',
            once: true,
            onEnter: (els) =>
              gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out', overwrite: true }),
          });
        }
      });

      // La mise en page change (filtres, langue, polices, images) : on recalcule
      // les positions de déclenchement pour qu'aucun élément ne reste masqué.
      let timer = 0;
      const observer = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 120);
      });
      observer.observe(document.body);

      cleanup = () => {
        clearTimeout(timer);
        observer.disconnect();
        ctx.revert();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
}
