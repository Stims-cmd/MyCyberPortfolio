import { useI18n } from './hooks/useI18n.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import styles from './App.module.css';

// Sections à construire aux phases suivantes (squelettes provisoires).
const upcoming = [
  { id: 'certifications', titleKey: 'sections.certifications' },
  { id: 'about', titleKey: 'sections.about' },
  { id: 'projects', titleKey: 'sections.projects' },
  { id: 'skills', titleKey: 'sections.skills' },
  { id: 'timeline', titleKey: 'sections.timeline' },
  { id: 'contact', titleKey: 'sections.contact' },
];

export default function App() {
  const { t } = useI18n();

  return (
    <>
      <a className="skip-link" href="#content">
        {t('nav.skip')}
      </a>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Hero />
        {upcoming.map(({ id, titleKey }) => (
          <section key={id} id={id} className={`container ${styles.section}`} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{t(titleKey)}</h2>
            <p className={styles.muted}>{t('common.underConstruction')}</p>
          </section>
        ))}
      </main>
    </>
  );
}
