import { useI18n } from './hooks/useI18n.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import Projects from './components/Projects/Projects.jsx';
import styles from './App.module.css';

// Sections à construire aux phases suivantes (squelettes provisoires).
const beforeProjects = [
  { id: 'certifications', titleKey: 'sections.certifications' },
  { id: 'about', titleKey: 'sections.about' },
];
const afterProjects = [
  { id: 'skills', titleKey: 'sections.skills' },
  { id: 'timeline', titleKey: 'sections.timeline' },
  { id: 'contact', titleKey: 'sections.contact' },
];

export default function App() {
  const { t } = useI18n();
  const placeholder = ({ id, titleKey }) => (
    <section key={id} id={id} className={`container ${styles.section}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{t(titleKey)}</h2>
      <p className={styles.muted}>{t('common.underConstruction')}</p>
    </section>
  );

  return (
    <>
      <a className="skip-link" href="#content">
        {t('nav.skip')}
      </a>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Hero />
        {beforeProjects.map(placeholder)}
        <Projects />
        {afterProjects.map(placeholder)}
      </main>
    </>
  );
}
