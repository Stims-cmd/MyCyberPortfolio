import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { site } from '../../config/site.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { formatMonth } from '../../utils/localize.js';
import { mailtoUrl } from '../../utils/links.js';
import SectionHeader from '../common/SectionHeader.jsx';
import { socialLinks } from '../common/social.js';
import styles from './Contact.module.css';

const canCopy = typeof navigator !== 'undefined' && Boolean(navigator.clipboard?.writeText);
const capitalize = (s) => (s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s);

/** Bouton « Copier l'adresse », avec confirmation annoncée aux lecteurs d'écran. */
function CopyButton({ value }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  if (!canCopy) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      /* copie refusée par le navigateur : le lien mailto reste disponible */
    }
  };

  return (
    <>
      <button type="button" className={styles.secondary} onClick={copy}>
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        {copied ? t('contact.copied') : t('contact.copy')}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {copied ? t('contact.copiedAnnounce') : ''}
      </span>
    </>
  );
}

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

export default function Contact() {
  const { t } = useI18n();
  const mailto = mailtoUrl(site.email);
  const email = mailto ? site.email.trim() : null;
  const hasChannels = Boolean(email) || socialLinks.length > 0;

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          <SectionHeader id="contact-title" title={t('sections.contact')} intro={t('contact.intro')} />

          {email && (
            <div className={styles.email} data-reveal>
              <p className={styles.emailLabel}>{t('contact.emailLabel')}</p>
              <a className={styles.emailLink} href={mailto}>
                {email}
              </a>
              <div className={styles.actions}>
                <a className={styles.primary} href={mailto}>
                  <Mail size={18} aria-hidden="true" />
                  {t('contact.write')}
                </a>
                <CopyButton value={email} />
              </div>
            </div>
          )}

          {!hasChannels && <p className={styles.empty}>{t('contact.empty')}</p>}
        </div>

        <div className={styles.aside}>
          {socialLinks.length > 0 && (
            <ul className={styles.channels}>
              {socialLinks.map(({ key, url, Icon, Mark = Icon }) => (
                <li key={key} data-reveal-item>
                  <a className={styles.channel} href={url} target="_blank" rel="noopener noreferrer">
                    <span className={styles.channelIcon}>
                      <Mark size={22} />
                    </span>
                    <span className={styles.channelText}>
                      <span className={styles.channelName}>{t(`contact.channels.${key}.name`)}</span>
                      <span className={styles.channelHint}>{t(`contact.channels.${key}.hint`)}</span>
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" className={styles.channelArrow} />
                    <span className="visually-hidden">{t('common.newTab')}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Availability />
        </div>
      </div>
    </section>
  );
}
