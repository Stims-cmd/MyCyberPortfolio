import { useI18n } from './hooks/useI18n.jsx';
import { useScrollAnimations } from './hooks/useScrollAnimations.js';
import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import Certifications from './components/Certifications/Certifications.jsx';
import About from './components/About/About.jsx';
import Projects from './components/Projects/Projects.jsx';
import Skills from './components/Skills/Skills.jsx';
import Timeline from './components/Timeline/Timeline.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';

// L'ordre des sections doit rester cohérent avec NAV_ITEMS (Navbar.jsx).
export default function App() {
  const { t } = useI18n();
  useScrollAnimations();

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
        <Contact />
      </main>
      <Footer />
    </>
  );
}
