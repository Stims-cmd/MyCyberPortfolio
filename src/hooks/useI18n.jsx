import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { site } from '../config/site.js';
import { FALLBACK_LANGUAGE, frenchSpacing, getPath, interpolate, localize } from '../utils/localize.js';
import fr from '../translations/fr.json';
import en from '../translations/en.json';
import es from '../translations/es.json';

const dictionaries = { fr, en, es };
const STORAGE_KEY = 'sd-lang';
const available = site.languages.filter((l) => dictionaries[l]);

const URL_PARAM = 'lang';
const pick = (code) => {
  const short = String(code ?? '').toLowerCase().split('-')[0];
  return available.includes(short) ? short : null;
};

/**
 * Langue au chargement, par ordre de priorité :
 * 1. paramètre d'URL (?lang=en), pour partager un lien dans une langue précise ;
 * 2. choix mémorisé lors d'une visite précédente ;
 * 3. langue du navigateur, si `site.detectBrowserLanguage` est activé ;
 * 4. langue par défaut de la configuration, puis français.
 */
function initialLanguage() {
  const fromUrl = pick(new URLSearchParams(window.location.search).get(URL_PARAM));
  if (fromUrl) return fromUrl;
  try {
    const stored = pick(localStorage.getItem(STORAGE_KEY));
    if (stored) return stored;
  } catch {
    /* stockage indisponible */
  }
  if (site.detectBrowserLanguage) {
    const fromBrowser = (navigator.languages ?? [navigator.language]).map(pick).find(Boolean);
    if (fromBrowser) return fromBrowser;
  }
  return pick(site.defaultLanguage) ?? FALLBACK_LANGUAGE;
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLanguage);

  const setLang = useCallback((next) => {
    if (!available.includes(next)) return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* stockage indisponible */
    }
    // Garde un éventuel ?lang= de l'URL cohérent avec le choix, sans recharger.
    const url = new URL(window.location.href);
    if (url.searchParams.has(URL_PARAM)) {
      url.searchParams.set(URL_PARAM, next);
      window.history.replaceState(window.history.state, '', url);
    }
  }, []);

  /** t('nav.projects') : chaîne d'interface, avec repli vers le français puis la clé. */
  const t = useCallback(
    (key, vars) => {
      let value = getPath(dictionaries[lang], key);
      if (value == null) {
        value = getPath(dictionaries[FALLBACK_LANGUAGE], key);
        if (import.meta.env.DEV) console.warn(`[i18n] clé manquante en « ${lang} » : ${key}`);
      }
      const text = interpolate(value ?? key, vars);
      return lang === 'fr' ? frenchSpacing(text) : text;
    },
    [lang],
  );

  /** l(champ) : contenu de données traduit ({ fr, en, es }). */
  const l = useCallback(
    (value, fallback) => {
      const text = localize(value, lang, fallback);
      return lang === 'fr' ? frenchSpacing(text) : text;
    },
    [lang],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  }, [lang, t]);

  const value = useMemo(() => ({ lang, setLang, languages: available, t, l }), [lang, setLang, t, l]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n doit être utilisé dans <I18nProvider>.');
  return ctx;
}
