import styles from './SectionHeader.module.css';

/** Titre de section (h2) avec filet magenta et chapô facultatif. */
export default function SectionHeader({ id, title, intro, className }) {
  return (
    <header className={`${styles.header} ${className ?? ''}`} data-reveal>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </header>
  );
}
