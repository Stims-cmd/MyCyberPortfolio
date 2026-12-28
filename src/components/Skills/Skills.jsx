import { categoriesById, scale, skills } from '../../data/index.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import DemoTag from '../common/DemoTag.jsx';
import RadarChart from './RadarChart.jsx';
import styles from './Skills.module.css';

export default function Skills() {
  const { t, l } = useI18n();
  const axes = skills.map((s) => ({
    ...s,
    label: l(categoriesById[s.category]?.label, s.id),
  }));
  const hasLevels = axes.some((a) => a.level != null);
  const hasDemo = axes.some((a) => a.demo);
  const levelLabel = (level) => t(`skills.levels.${Math.round(level)}`);
  const steps = Array.from({ length: scale.max }, (_, k) => k + 1);

  return (
    <section id="skills" className={styles.skills} aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader id="skills-title" title={t('sections.skills')} intro={t('skills.intro')} />

        <div className={styles.layout}>
          <figure className={styles.figure} aria-label={t('skills.chartLabel')} data-reveal>
            {hasDemo && (
              <p className={styles.notice}>
                <DemoTag />
                <span>{t('skills.demoNotice')}</span>
              </p>
            )}
            <RadarChart axes={axes} max={scale.max} />
            <figcaption className={styles.caption}>
              {hasLevels ? (
                <>
                  <p className={styles.scaleTitle}>{t('skills.scaleTitle')}</p>
                  <p className={styles.scaleHint}>{t('skills.scaleHint')}</p>
                  <dl className={styles.scale}>
                    {steps.map((k) => (
                      <div key={k}>
                        <dt>
                          <span className={styles.step}>{k}</span>
                          {levelLabel(k)}
                        </dt>
                        <dd>{t(`skills.levelHints.${k}`)}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : (
                <p className={styles.pending}>{t('skills.pending')}</p>
              )}
            </figcaption>
          </figure>

          <div className={styles.details}>
            <h3 className={styles.listTitle}>{t('skills.listTitle')}</h3>
            <ol className={styles.list}>
              {axes.map((a, i) => {
                const items = a.items.map((item) => l(item)).filter(Boolean);
                return (
                  <li key={a.id} className={styles.item} data-reveal-item>
                    <span className={styles.num} aria-hidden="true">
                      {i + 1}
                    </span>
                    <div className={styles.itemBody}>
                      <h4 className={styles.itemTitle}>{a.label}</h4>
                      <p className={a.level != null ? styles.level : styles.levelMissing}>
                        {a.level != null
                          ? t('skills.level', { label: levelLabel(a.level) })
                          : t('skills.notProvided')}
                      </p>
                      {items.length > 0 ? (
                        <ul className={styles.tags}>
                          {items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className={styles.itemsEmpty}>{t('skills.itemsEmpty')}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
