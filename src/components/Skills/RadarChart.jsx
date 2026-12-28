/**
 * Diagramme radar en SVG, sans bibliothèque.
 * Purement visuel (aria-hidden) : l'information équivalente est fournie par la
 * liste textuelle de la section Compétences.
 *
 * axes : [{ id, label, level }]  — level = null si non renseigné
 * max  : valeur maximale de l'échelle
 */
import styles from './RadarChart.module.css';

const C = 50; // centre du repère (viewBox 0 0 100 100)
const R = 38; // rayon du cercle extérieur
const LABEL_R = 46; // rayon de positionnement des libellés

/** Angle de l'axe i : le premier axe pointe vers le haut, sens horaire. */
const angle = (i, n) => -Math.PI / 2 + (2 * Math.PI * i) / n;
const point = (i, n, r) => [C + r * Math.cos(angle(i, n)), C + r * Math.sin(angle(i, n))];
const fmt = (pts) => pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
const align = (v) => (Math.abs(v) < 0.2 ? 'center' : v > 0 ? 'start' : 'end');

export default function RadarChart({ axes, max }) {
  const n = axes.length;
  if (n < 3) return null; // un radar n'a de sens qu'à partir de 3 axes

  const rings = Array.from({ length: max }, (_, k) => ((k + 1) / max) * R);
  const defined = axes.filter((a) => a.level != null);
  const complete = defined.length === n;
  const shape = axes.map((a, i) => point(i, n, ((a.level ?? 0) / max) * R));

  return (
    <div className={styles.radar} aria-hidden="true">
      <div className={styles.chart}>
        <svg viewBox="0 0 100 100" className={styles.svg} focusable="false">
          {/* Fond, puis grille : polygones concentriques, un par palier */}
          <polygon points={fmt(axes.map((_, i) => point(i, n, R)))} className={styles.backdrop} />
          {rings.map((r, k) => (
            <polygon
              key={r}
              points={fmt(axes.map((_, i) => point(i, n, r)))}
              className={k === rings.length - 1 ? styles.ringOuter : styles.ring}
            />
          ))}
          {axes.map((a, i) => {
            const [x, y] = point(i, n, R);
            return <line key={a.id} x1={C} y1={C} x2={x} y2={y} className={styles.axis} />;
          })}
          {/* Numéros des paliers le long du premier axe */}
          {rings.map((r, k) => (
            <text key={`t${r}`} x={C + 1.8} y={C - r - 0.8} className={styles.ringLabel}>
              {k + 1}
            </text>
          ))}

          {complete && <polygon points={fmt(shape)} className={styles.shape} />}
          {axes.map((a, i) =>
            a.level != null ? (
              <circle key={`p${a.id}`} cx={shape[i][0]} cy={shape[i][1]} r="1.5" className={styles.dot} />
            ) : null,
          )}
        </svg>

        {axes.map((a, i) => {
          const [x, y] = point(i, n, LABEL_R);
          return (
            <span
              key={a.id}
              className={styles.label}
              data-x={align(Math.cos(angle(i, n)))}
              data-y={align(Math.sin(angle(i, n)))}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className={styles.num}>{i + 1}</span>
              <span className={styles.text}>{a.label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
