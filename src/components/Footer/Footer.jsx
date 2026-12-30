import { ArrowUp } from 'lucide-react';
import { site } from '../../config/site.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { socialLinks } from '../common/social.js';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    // Pied de page sombre dans les deux thèmes, comme la galerie de projets.
    <footer className={styles.footer} data-theme="dark">
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <span className={styles.monogram} aria-hidden="true">
            {site.monogram}
            <span className={styles.dot} />
          </span>
          <p className={styles.text}>
            © {year} {site.name}
            <br />
            {t('footer.note')}
          </p>
        </div>

        <div className={styles.links}>
          {socialLinks.length > 0 && (
            <ul className={styles.social}>
              {socialLinks.map(({ key, url, Icon, wide }) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={`${styles.iconLink} ${wide ? styles.iconWide : ''}`}>
                    <Icon size={18} />
                    <span className="visually-hidden">
                      {t(`social.${key}`, { name: site.name })} {t('common.newTab')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <a href="#home" className={styles.top}>
            {t('footer.backToTop')}
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
