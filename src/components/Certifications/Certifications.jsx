import { ExternalLink } from 'lucide-react';
import { certifications } from '../../data/index.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { assetUrl } from '../../utils/assets.js';
import { formatMonth } from '../../utils/localize.js';
import SectionHeader from '../common/SectionHeader.jsx';
import DemoTag from '../common/DemoTag.jsx';
import styles from './Certifications.module.css';

/** Initiales de l'organisme, utilisées quand aucun logo n'est fourni. */
const initials = (text) =>
  String(text)
    .replace(/\[[^\]]*\]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toLocaleUpperCase())
    .join('') || '·';

function CertificationCard({ cert }) {
  const { t, l, lang } = useI18n();
  const name = l(cert.name);
  const logo = assetUrl(cert.logo);
  const description = l(cert.description);

  return (
    <li className={styles.card} data-reveal-item>
      <div className={styles.logo} aria-hidden="true">
        {logo ? (
          <img src={logo} alt="" width="56" height="56" loading="lazy" decoding="async" />
        ) : (
          <span className={styles.initials}>{initials(cert.issuer)}</span>
        )}
      </div>
      <div className={styles.body}>
        {cert.demo && <DemoTag />}
        {cert.status === 'preparing' && <span className={styles.status}>{t('certifications.preparing')}</span>}
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.issuer}>{t('certifications.issuedBy', { issuer: cert.issuer })}</p>
        {cert.status === 'preparing' && cert.target && (
          <p className={styles.dates}>{t('certifications.target', { date: formatMonth(cert.target, lang) })}</p>
        )}
        {cert.status !== 'preparing' && (cert.issued || cert.expires) && (
          <p className={styles.dates}>
            {cert.issued && <span>{t('certifications.issuedOn', { date: formatMonth(cert.issued, lang) })}</span>}
            {cert.expires && <span>{t('certifications.expires', { date: formatMonth(cert.expires, lang) })}</span>}
          </p>
        )}
        {description && <p className={styles.description}>{description}</p>}
        {cert.verifyUrl && (
          <a className={styles.verify} href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
            {t('certifications.verify')}
            <span className="visually-hidden">
              {' '}
              — {name} {t('common.newTab')}
            </span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}

export default function Certifications() {
  const { t } = useI18n();
  const hasItems = certifications.length > 0;

  return (
    <section id="certifications" className={styles.section} aria-labelledby="certifications-title">
      <div className="container">
        <SectionHeader
          id="certifications-title"
          title={t('sections.certifications')}
          intro={hasItems ? t('certifications.intro') : null}
        />
        {hasItems ? (
          <ul className={styles.list}>
            {certifications.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>{t('certifications.empty')}</p>
        )}
      </div>
    </section>
  );
}
