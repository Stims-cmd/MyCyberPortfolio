import { categoriesById } from '../../data/index.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { formatMonth } from '../../utils/localize.js';
import OriginBadge from './OriginBadge.jsx';
import styles from './ProjectMeta.module.css';

/** Repères d'un projet : provenance (sauf si affichée ailleurs), catégorie, date, équipe, mention démo. */
export default function ProjectMeta({ project, showOrigin = true }) {
  const { t, l, lang } = useI18n();
  const category = categoriesById[project.category];

  return (
    <ul className={styles.meta}>
      {showOrigin && <OriginBadge origin={project.origin} as="li" />}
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
