import { site } from '../../config/site.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { formatMonth } from '../../utils/localize.js';
import { socialLinks } from '../common/social.js';
import CvButton from '../common/CvButton.jsx';
import CertificationBadges from '../Certifications/CertificationBadges.jsx';
import Portrait from './Portrait.jsx';
import styles from './Hero.module.css';

const capitalize = (s) => (s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s);

function Availability() {
  const { t, l, lang } = useI18n();
  const { availability } = site;
  if (!availability?.open) return null;

  return (
    <div className={styles.availability}>
      <p className={styles.availabilityTitle}>
        <span className={styles.statusDot} aria-hidden="true" />
        {l(availability.headline)}
      </p>
      <dl className={styles.availabilityDetails}>
        {availability.startDate && (
          <div>
            <dt>{t('hero.availability.start')}</dt>
            <dd>{capitalize(formatMonth(availability.startDate, lang))}</dd>
          </div>
        )}
        {availability.rhythm && (
          <div>
            <dt>{t('hero.availability.rhythm')}</dt>
            <dd>{l(availability.rhythm)}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

function SocialLinks() {
  const { t } = useI18n();
  if (!socialLinks.length) return null;

  return (
    <ul className={styles.social} aria-label={t('hero.socialLabel')}>
      {socialLinks.map(({ key, url, Icon, wide }) => (
        <li key={key}>
          <a href={url} target="_blank" rel="noopener noreferrer" className={`${styles.socialLink} ${wide ? styles.socialWide : ''}`}>
            <Icon size={20} />
            <span className="visually-hidden">
              {t(`social.${key}`, { name: site.name })} {t('common.newTab')}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  const { t, l } = useI18n();
  const [first, ...rest] = site.name.split(' ');

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content}>
        <p className={styles.greeting}>{t('hero.greeting')}</p>
        <h1 id="hero-title" className={styles.name}>
          <span>{first}</span> <span className={styles.lastName}>{rest.join(' ')}</span>
        </h1>
        <p className={styles.role}>{l(site.title)}</p>
        {site.tagline && <p className={styles.tagline}>{l(site.tagline)}</p>}

        <Availability />

        <div className={styles.actions}>
          <CvButton variant="primary" />
          <SocialLinks />
        </div>

        <CertificationBadges />
      </div>

      <div className={styles.visual}>
        <div className={styles.panel} aria-hidden="true" />
        <Portrait />
      </div>
    </section>
  );
}
