import { categoriesById } from '../../data/index.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { formatMonth } from '../../utils/localize.js';
import styles from './ProjectMeta.module.css';

/** Badges d'un projet : provenance (Pro / Perso / École), catégorie, date, équipe, mention démo. */
export default function ProjectMeta({ project }) {
  const { t, l, lang } = useI18n();
  const category = categoriesById[project.category];

  return (
    <ul className={styles.meta}>
      {project.origin && (
        <li className={`${styles.origin} ${styles[project.origin]}`}>
          <span className="visually-hidden">{t('projects.originLabel')} </span>
          {t(`origins.${project.origin}`)}
        </li>
      )}
      {category && (
        <li className={styles.category}>
          <span className="visually-hidden">{t('projects.categoryLabel')} </span>
          {l(category.label)}
        </li>
      )}
      {project.date && (
        <li className={styles.date}>
          <span className="visually-hidden">{t('projects.dateLabel')} </span>
          {project.ongoing && `${t('projects.ongoingSince')} `}
          <time dateTime={project.date}>{formatMonth(project.date, lang)}</time>
        </li>
      )}
      {project.team && (
        <li className={styles.team}>
          <span className="visually-hidden">{t('projects.teamLabel')} </span>
          {t(`projects.team.${project.team}`)}
        </li>
      )}
      {project.demo && <li className={styles.demo}>{t('projects.demoTag')}</li>}
    </ul>
  );
}
