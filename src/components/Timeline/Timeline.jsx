import { BriefcaseBusiness, ChevronDown, GraduationCap, Trophy } from 'lucide-react';
import { experience } from '../../data/index.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { formatMonth } from '../../utils/localize.js';
import SectionHeader from '../common/SectionHeader.jsx';
import DemoTag from '../common/DemoTag.jsx';
import styles from './Timeline.module.css';

const ICONS = { education: GraduationCap, experience: BriefcaseBusiness, achievement: Trophy };

function Period({ start, end }) {
  const { t, lang } = useI18n();
  if (!start && !end) return null;
  return (
    <p className={styles.period}>
      <span className="visually-hidden">{t('timeline.period')} </span>
      {start && <time dateTime={start}>{formatMonth(start, lang)}</time>}
      {/* Même mois de début et de fin : la date n'est affichée qu'une fois. */}
      {start !== end && (
        <>
          {start && ' – '}
          {end ? <time dateTime={end}>{formatMonth(end, lang)}</time> : t('timeline.present')}
        </>
      )}
    </p>
  );
}

/** Avis reçu sur une mission : citation sobre, avec lien vers la source. */
function Review({ review }) {
  const { t, l, lang } = useI18n();
  const source = l(review.source);
  return (
    <figure className={styles.review}>
      <blockquote>{t('timeline.quote', { text: l(review.quote) })}</blockquote>
      <figcaption>
        <span>{l(review.author)}</span>
        {source &&
          (review.url ? (
            <a href={review.url} target="_blank" rel="noopener noreferrer">
              {t('timeline.review', { source })}
              <span className="visually-hidden"> {t('common.newTab')}</span>
            </a>
          ) : (
            <span>{t('timeline.review', { source })}</span>
          ))}
        {lang !== 'fr' && <span>{t('timeline.translated')}</span>}
      </figcaption>
    </figure>
  );
}

function Entry({ entry }) {
  const { t, l } = useI18n();
  const Icon = ICONS[entry.type];
  const description = l(entry.description);
  const modules = entry.modules.map((m) => l(m)).filter(Boolean);
  const highlights = entry.highlights.map((h) => l(h)).filter(Boolean);
  const place = [entry.organization, entry.location].filter(Boolean).join(' · ');

  return (
    <li className={styles.entry} data-reveal-item>
      <span className={styles.marker} aria-hidden="true">
        <Icon size={16} />
      </span>
      <div className={styles.card}>
        <div className={styles.meta}>
          <span className={styles.type}>{t(`timeline.types.${entry.type}`)}</span>
          <Period start={entry.start} end={entry.end} />
          {entry.demo && <DemoTag />}
        </div>
        <h3 className={styles.title}>{l(entry.title)}</h3>
        {place && <p className={styles.place}>{place}</p>}
        {description && <p className={styles.description}>{description}</p>}
        {highlights.length > 0 && (
          <ul className={styles.highlights}>
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {entry.review && <Review review={entry.review} />}
        {modules.length > 0 && (
          <details className={styles.modules}>
            <summary>
              {t('timeline.modules', { count: modules.length })}
              <ChevronDown size={16} aria-hidden="true" className={styles.chevron} />
            </summary>
            <ul>
              {modules.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </li>
  );
}

export default function Timeline() {
  const { t } = useI18n();
  const hasItems = experience.length > 0;

  return (
    <section id="timeline" className={styles.section} aria-labelledby="timeline-title">
      <div className="container">
        <SectionHeader
          id="timeline-title"
          title={t('sections.timeline')}
          intro={hasItems ? t('timeline.intro') : null}
        />
        {hasItems ? (
          <ol className={styles.list}>
            {experience.map((entry) => (
              <Entry key={entry.id} entry={entry} />
            ))}
          </ol>
        ) : (
          <p className={styles.empty}>{t('timeline.empty')}</p>
        )}
      </div>
    </section>
  );
}
