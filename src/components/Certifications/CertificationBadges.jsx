import { useId } from 'react';
import { certifications } from '../../data/index.js';
import { assetUrl } from '../../utils/assets.js';
import { formatMonth } from '../../utils/localize.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import styles from './CertificationBadges.module.css';

/**
 * Rangée de logos de certifications sous le hero. N'affiche rien tant
 * qu'aucune certification n'est renseignée dans src/data/certifications.js.
 */
function Badge({ cert }) {
  const { t, l, lang } = useI18n();
  const tipId = useId();
  const name = l(cert.name);
  const logo = assetUrl(cert.logo);

  const content = (
    <>
      {logo ? (
        <img src={logo} alt="" width="48" height="48" loading="lazy" decoding="async" />
      ) : (
        <span className={styles.textLogo} aria-hidden="true">
          {name}
        </span>
      )}
      <span className="visually-hidden">{name}</span>
    </>
  );

  const tooltip = (
    <span role="tooltip" id={tipId} className={styles.tooltip}>
      <strong>{name}</strong>
      <span>{t('certifications.issuedBy', { issuer: cert.issuer })}</span>
      {cert.issued && <span>{t('certifications.issuedOn', { date: formatMonth(cert.issued, lang) })}</span>}
    </span>
  );

  return (
    <li className={styles.item}>
      {cert.verifyUrl ? (
        <a
          className={styles.badge}
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={tipId}
        >
          {content}
          <span className="visually-hidden">{t('common.newTab')}</span>
        </a>
      ) : (
        <span className={styles.badge} tabIndex={0} aria-describedby={tipId}>
          {content}
        </span>
      )}
      {tooltip}
    </li>
  );
}

export default function CertificationBadges() {
  const { t } = useI18n();
  const featured = certifications.filter((c) => c.featured);
  if (!featured.length) return null;

  return (
    <div className={styles.wrapper}>
      <p className={styles.label} id="hero-certs-label">
        {t('certifications.rowLabel')}
      </p>
      <ul className={styles.list} aria-labelledby="hero-certs-label">
        {featured.map((cert) => (
          <Badge key={cert.id} cert={cert} />
        ))}
      </ul>
    </div>
  );
}
