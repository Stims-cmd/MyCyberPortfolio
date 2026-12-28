import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { site } from '../config/site.js';
import { FALLBACK_LANGUAGE, getPath, interpolate, localize } from '../utils/localize.js';
import fr from '../translations/fr.json';
import en from '../translations/en.json';
import es from '../translations/es.json';

const dictionaries = { fr, en, es };
const STORAGE_KEY = 'sd-lang';
const available = site.languages.filter((l) => dictionaries[l]);

function initialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (available.includes(stored)) return stored;
  } catch {
    /* stockage indisponible */
  }
  return available.includes(site.defaultLanguage) ? site.defaultLanguage : FALLBACK_LANGUAGE;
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
  }, []);

  /** t('nav.projects') : chaîne d'interface, avec repli vers le français puis la clé. */
  const t = useCallback(
    (key, vars) => {
      let value = getPath(dictionaries[lang], key);
      if (value == null) {
        value = getPath(dictionaries[FALLBACK_LANGUAGE], key);
        if (import.meta.env.DEV) console.warn(`[i18n] clé manquante en « ${lang} » : ${key}`);
      }
      return interpolate(value ?? key, vars);
    },
    [lang],
  );

  /** l(champ) : contenu de données traduit ({ fr, en, es }). */
  const l = useCallback((value, fallback) => localize(value, lang, fallback), [lang]);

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
