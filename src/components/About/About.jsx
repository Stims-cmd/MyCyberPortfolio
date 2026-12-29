import { about } from '../../data/index.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import styles from './About.module.css';

// Ordre d'affichage des blocs ; un bloc à `null` dans src/data/about.js est masqué.
const BLOCKS = ['background', 'interests', 'motivation', 'approach', 'qualities', 'ai'];

/** Découpe un texte en paragraphes (séparés par une ligne vide). */
function Paragraphs({ text, className, firstClassName }) {
  return String(text)
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p, i) => (
      <p key={i} className={i === 0 && firstClassName ? firstClassName : className}>
        {p}
      </p>
    ));
}

export default function About() {
  const { t, l } = useI18n();
  const intro = l(about.intro);
  const goal = l(about.goal);
  const blocks = BLOCKS.map((key) => ({ key, text: l(about[key]) })).filter((b) => b.text);

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className="container">
        <SectionHeader id="about-title" title={t('sections.about')} />

        {(intro || goal) && (
          <div className={styles.top}>
            {intro && (
              <div className={styles.intro} data-reveal>
                <Paragraphs text={intro} className={styles.introText} firstClassName={styles.lead} />
              </div>
            )}
            {goal && (
              <aside className={styles.goal} data-reveal aria-labelledby="about-goal-title">
                <h3 id="about-goal-title" className={styles.goalTitle}>
                  {t('about.blocks.goal')}
                </h3>
                <Paragraphs text={goal} />
              </aside>
            )}
          </div>
        )}

        {blocks.length > 0 && (
          <div className={styles.blocks}>
            {blocks.map(({ key, text }, i) => (
              <article key={key} className={styles.block} data-reveal-item>
                <span className={styles.index} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.blockTitle}>{t(`about.blocks.${key}`)}</h3>
                <Paragraphs text={text} className={styles.blockText} />
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
