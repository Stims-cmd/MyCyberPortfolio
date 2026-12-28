import { useI18n } from '../../hooks/useI18n.jsx';
import styles from './DemoTag.module.css';

/** Petit badge signalant une donnée fictive de démonstration (développement uniquement). */
export default function DemoTag({ children }) {
  const { t } = useI18n();
  return <span className={styles.tag}>{children ?? t('common.demoData')}</span>;
}
