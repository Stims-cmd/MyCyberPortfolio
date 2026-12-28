import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'sd-theme';
const SWITCH_CLASS = 'theme-switching'; // transitions de couleurs, voir global.css
let switchTimer = 0;

/** Active brièvement les transitions de couleurs pendant le changement de thème. */
function animateSwitch() {
  const root = document.documentElement;
  root.classList.add(SWITCH_CLASS);
  clearTimeout(switchTimer);
  switchTimer = setTimeout(() => root.classList.remove(SWITCH_CLASS), 400);
}
const media = () => window.matchMedia('(prefers-color-scheme: dark)');

function readStored() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

/**
 * Thème clair/sombre. Sans choix explicite, suit la préférence système
 * (y compris si elle change). Un choix explicite est mémorisé localement.
 */
export function useTheme() {
  const [stored, setStored] = useState(readStored);
  const [system, setSystem] = useState(() => (media().matches ? 'dark' : 'light'));
  const theme = stored ?? system;

  useEffect(() => {
    const mq = media();
    const onChange = (e) => setSystem(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    animateSwitch();
    setStored(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* stockage indisponible */
    }
  }, [theme]);

  return { theme, toggleTheme };
}
