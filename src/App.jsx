/**
 * Squelette Phase 1 : sections vides, navigation minimale et contrôles
 * provisoires de langue et de thème pour valider les fondations.
 * Les vrais composants (Navbar, Hero, Projects…) arrivent aux phases suivantes.
 */
import { useI18n } from './hooks/useI18n.jsx';
import { useTheme } from './hooks/useTheme.js';
import { site } from './config/site.js';
import { projects, certifications, skills, experience } from './data/index.js';
import styles from './App.module.css';

const sections = [
  { id: 'home', titleKey: null },
  { id: 'certifications', titleKey: 'sections.certifications' },
  { id: 'about', titleKey: 'sections.about' },
  { id: 'projects', titleKey: 'sections.projects' },
  { id: 'skills', titleKey: 'sections.skills' },
  { id: 'timeline', titleKey: 'sections.timeline' },
  { id: 'contact', titleKey: 'sections.contact' },
];

const navItems = ['home', 'projects', 'about', 'skills', 'contact'];

export default function App() {
  const { t, l, lang, setLang, languages } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className={styles.header}>
        <a href="#home" className={styles.monogram}>
          {site.monogram}
        </a>
        <nav aria-label={t('nav.label')}>
          <ul className={styles.nav}>
            {navItems.map((id) => (
              <li key={id}>
                <a href={`#${id}`}>{t(`nav.${id}`)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.controls}>
          {languages.map((code) => (
            <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
              {code.toUpperCase()}
            </button>
          ))}
          <button type="button" onClick={toggleTheme}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </header>

      <main>
        {sections.map(({ id, titleKey }) => (
          <section key={id} id={id} className={styles.section}>
            {titleKey ? (
              <h2>{t(titleKey)}</h2>
            ) : (
              <>
                <h1>{site.name}</h1>
                <p className={styles.lead}>{l(site.title)}</p>
              </>
            )}
            <p className={styles.muted}>{t('common.underConstruction')}</p>
          </section>
        ))}

        {import.meta.env.DEV && (
          <aside className={styles.devPanel}>
            <strong>{t('common.demoData')} (dev)</strong>
            <ul>
              <li>Projets : {projects.length}</li>
              <li>Certifications : {certifications.length}</li>
              <li>Compétences : {skills.length} (niveaux renseignés : {skills.filter((s) => s.level != null).length})</li>
              <li>Parcours : {experience.length}</li>
            </ul>
          </aside>
        )}
      </main>
    </>
  );
}
