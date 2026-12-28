import { useEffect, useState } from 'react';

/** true dès que la page a défilé de plus de `threshold` pixels. */
export function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

/**
 * Entrée de navigation correspondant à la section en cours de lecture.
 *
 * Toutes les sections de <main> sont prises en compte, dans l'ordre du DOM :
 * une section absente de la navigation (ex. Certifications, Parcours) active
 * l'entrée de navigation qui la précède sur la page. La section lue est la
 * dernière dont le haut a franchi une ligne située à 35 % de la hauteur de
 * l'écran ; en bas de page, la dernière section l'emporte.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    const navIds = new Set(key.split('|'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const sections = [...document.querySelectorAll('main section[id]')];
      if (!sections.length) return;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let current = null;
      for (const section of sections) {
        if (navIds.has(section.id)) {
          // Entrée de navigation la plus récente rencontrée sur la page.
          if (atBottom || section.getBoundingClientRect().top <= line) current = section.id;
          else break;
        } else if (section.getBoundingClientRect().top > line && !atBottom) {
          break;
        }
      }
      setActive(current ?? key.split('|')[0]);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [key]);

  return active;
}
