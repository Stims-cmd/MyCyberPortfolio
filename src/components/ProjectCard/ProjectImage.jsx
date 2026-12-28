import { useState } from 'react';
import { assetUrl } from '../../utils/assets.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import styles from './ProjectImage.module.css';

/** Petit hachage déterministe : chaque projet garde la même composition. */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Visuel de remplacement sobre lorsqu'un projet n'a pas (ou plus) d'image. */
function ProjectVisual({ seed }) {
  const h = hash(seed);
  const cx = 900 + (h % 500);
  const cy = 300 + ((h >>> 8) % 300);
  const r = 220 + ((h >>> 16) % 160);
  const angle = ((h >>> 4) % 360) * (Math.PI / 180);
  const sweepEnd = angle + Math.PI / 2;
  const p = (a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  const lineY = 680 + ((h >>> 12) % 180);

  return (
    <svg className={styles.visual} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="1600" height="1000" fill="var(--ink-2)" />
      <g fill="none" stroke="var(--paper)" strokeOpacity="0.1" strokeWidth="2">
        <circle cx={cx} cy={cy} r={r} />
        <circle cx={cx} cy={cy} r={r * 0.62} />
        <line x1="0" y1={lineY} x2="1600" y2={lineY} />
      </g>
      <path d={`M ${p(angle)} A ${r} ${r} 0 0 1 ${p(sweepEnd)}`} fill="none" stroke="var(--magenta)" strokeWidth="5" />
      <rect x="120" y={lineY - 14} width="28" height="28" fill="var(--magenta)" />
    </svg>
  );
}

export default function ProjectImage({ project, className = '', eager = false }) {
  const { l } = useI18n();
  const src = assetUrl(project.image);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`${styles.media} ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={l(project.imageAlt, '')}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width="1600"
          height="1000"
          onError={() => setFailed(true)}
        />
      ) : (
        <ProjectVisual seed={project.id} />
      )}
    </div>
  );
}
