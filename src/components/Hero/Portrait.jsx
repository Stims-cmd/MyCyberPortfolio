import { useState } from 'react';
import { site } from '../../config/site.js';
import { assetUrl } from '../../utils/assets.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import styles from './Hero.module.css';

/**
 * Visuel de remplacement sobre, affiché tant qu'aucune photo n'est fournie
 * (ou si elle ne se charge pas) : composition géométrique autour du monogramme.
 */
function PortraitFallback() {
  return (
    <svg className={styles.fallback} viewBox="0 0 400 500" aria-hidden="true" focusable="false">
      <circle cx="232" cy="214" r="148" fill="none" stroke="currentColor" strokeOpacity="0.16" />
      <circle cx="232" cy="214" r="96" fill="none" stroke="currentColor" strokeOpacity="0.08" />
      <path d="M 84 214 A 148 148 0 0 1 232 66" fill="none" stroke="var(--magenta)" strokeWidth="2" />
      <line x1="40" y1="420" x2="360" y2="420" stroke="currentColor" strokeOpacity="0.16" />
      <rect x="40" y="414" width="12" height="12" fill="var(--magenta)" />
      <text
        x="200"
        y="300"
        textAnchor="middle"
        fontFamily="Space Grotesk, system-ui, sans-serif"
        fontWeight="700"
        fontSize="200"
        letterSpacing="-12"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.85"
        strokeWidth="1.5"
      >
        SD
      </text>
    </svg>
  );
}

export default function Portrait() {
  const { l } = useI18n();
  const src = assetUrl(site.portrait.file);
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <figure className={styles.portrait}>
      <div className={styles.frame}>
        {showImage ? (
          <img
            src={src}
            alt={l(site.portrait.alt)}
            width="800"
            height="1000"
            decoding="async"
            fetchPriority="high"
            onError={() => setFailed(true)}
          />
        ) : (
          <PortraitFallback />
        )}
      </div>
    </figure>
  );
}
