import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'sd-theme';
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
    setStored(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* stockage indisponible */
    }
  }, [theme]);

  return { theme, toggleTheme };
}
