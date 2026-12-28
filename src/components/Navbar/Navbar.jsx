import { useEffect, useId, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { site } from '../../config/site.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { useTheme } from '../../hooks/useTheme.js';
import { useActiveSection, useScrolled } from '../../hooks/useScrollState.js';
import CvButton from '../common/CvButton.jsx';
import styles from './Navbar.module.css';

// Même ordre que les sections de la page (src/App.jsx).
export const NAV_ITEMS = ['home', 'about', 'projects', 'skills', 'contact'];
const MOBILE_QUERY = '(max-width: 899.98px)';

function LanguageSwitcher({ className }) {
  const { t, lang, setLang, languages } = useI18n();
  return (
    <div className={`${styles.lang} ${className ?? ''}`} role="group" aria-label={t('nav.language')}>
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {/* Nom accessible « FR – Français » : il contient le texte visible (WCAG 2.5.3). */}
          {code.toUpperCase()}
          <span className="visually-hidden"> – {t(`languages.${code}`)}</span>
        </button>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const toDark = theme !== 'dark';
  return (
    <button
      type="button"
      className={styles.iconButton}
      onClick={toggleTheme}
      aria-label={t(toDark ? 'nav.themeToDark' : 'nav.themeToLight')}
      title={t(toDark ? 'nav.themeToDark' : 'nav.themeToLight')}
    >
      {toDark ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
    </button>
  );
}

export default function Navbar() {
  const { t } = useI18n();
  const scrolled = useScrolled();
  const active = useActiveSection(NAV_ITEMS);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef(null);

  // Fermeture du menu mobile : Échap, passage en affichage bureau.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => !e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = NAV_ITEMS.map((id) => (
    <li key={id}>
      <a
        href={`#${id}`}
        className={styles.link}
        aria-current={active === id ? 'true' : undefined}
        onClick={() => setOpen(false)}
      >
        {t(`nav.${id}`)}
      </a>
    </li>
  ));

  return (
    <header className={`${styles.header} ${open ? styles.open : scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <a href="#home" className={styles.monogram}>
            <span>
              {site.monogram}
              <span className={styles.dot} aria-hidden="true" />
            </span>
            <span className="visually-hidden"> – {t('nav.homeLink', { name: site.name })}</span>
          </a>
          <CvButton variant="compact" />
        </div>

        <nav className={styles.desktopNav} aria-label={t('nav.label')}>
          <ul className={styles.list}>{links}</ul>
        </nav>

        <div className={styles.controls}>
          <LanguageSwitcher className={styles.desktopOnly} />
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className={`${styles.iconButton} ${styles.menuToggle}`}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={t(open ? 'nav.closeMenu' : 'nav.openMenu')}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} className={styles.mobilePanel} hidden={!open}>
        <nav aria-label={t('nav.label')}>
          <ul className={styles.mobileList}>{links}</ul>
        </nav>
        <LanguageSwitcher className={styles.mobileLang} />
      </div>
    </header>
  );
}
