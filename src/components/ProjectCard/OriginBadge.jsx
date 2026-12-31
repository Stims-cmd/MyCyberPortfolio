import { useI18n } from '../../hooks/useI18n.jsx';
import styles from './OriginBadge.module.css';

/** Provenance d'un projet (Pro / Perso / École), dans une pastille ovale. */
export default function OriginBadge({ origin, as: Tag = 'p', className = '' }) {
  const { t } = useI18n();
  if (!origin) return null;
  return (
    <Tag className={`${styles.badge} ${styles[origin]} ${className}`}>
      <span className="visually-hidden">{t('projects.originLabel')} </span>
      {t(`origins.${origin}`)}
    </Tag>
  );
}
