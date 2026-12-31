import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n.jsx';
import ProjectImage from './ProjectImage.jsx';
import OriginBadge from './OriginBadge.jsx';
import ProjectMeta from './ProjectMeta.jsx';
import styles from './ProjectCard.module.css';

const MAX_TOOLS = 4;

/**
 * Carte projet : image en haut, informations en dessous. Toute la carte est
 * cliquable via le bouton du titre (zone étendue), qui ouvre la modale.
 */
export default function ProjectCard({ project, onOpen }) {
  const { t, l } = useI18n();
  const tools = project.tools.slice(0, MAX_TOOLS);
  const hidden = project.tools.length - tools.length;

  return (
    <article className={styles.card}>
      <ProjectImage project={project} className={styles.media} />
      <OriginBadge origin={project.origin} className={styles.origin} />
      <div className={styles.body}>
        <ProjectMeta project={project} showOrigin={false} />
        <h3 className={styles.title}>
          <button type="button" className={styles.open} aria-haspopup="dialog" onClick={(e) => onOpen(project, e.currentTarget)}>
            {l(project.title)}
          </button>
        </h3>
        {project.summary && <p className={styles.summary}>{l(project.summary)}</p>}

        <div className={styles.footer}>
          {tools.length > 0 && (
            <ul className={styles.tools} aria-label={t('projects.toolsLabel')}>
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
              {hidden > 0 && (
                <li className={styles.more}>
                  <span aria-hidden="true">+{hidden}</span>
                  <span className="visually-hidden">{t('projects.moreTools', { count: hidden })}</span>
                </li>
              )}
            </ul>
          )}
          <span className={styles.cta} aria-hidden="true">
            {t('projects.view')}
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}
