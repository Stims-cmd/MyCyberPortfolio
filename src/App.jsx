import { useI18n } from './hooks/useI18n.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import Certifications from './components/Certifications/Certifications.jsx';
import About from './components/About/About.jsx';
import Projects from './components/Projects/Projects.jsx';
import Skills from './components/Skills/Skills.jsx';
import Timeline from './components/Timeline/Timeline.jsx';
import styles from './App.module.css';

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
        <Certifications />
        <About />
        <Projects />
        <Skills />
        <Timeline />
        {/* Contact : squelette provisoire, à construire. */}
        <section id="contact" className={`container ${styles.section}`} aria-labelledby="contact-title">
          <h2 id="contact-title">{t('sections.contact')}</h2>
          <p className={styles.muted}>{t('common.underConstruction')}</p>
        </section>
      </main>
    </>
  );
}
