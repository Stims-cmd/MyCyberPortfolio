import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Check, RotateCcw, Search, X } from 'lucide-react';
import { categories, categoriesById, projects } from '../../data/index.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import { filterProjects } from '../../utils/search.js';
import { getMotion } from '../../utils/motion.js';
import ProjectCard from '../ProjectCard/ProjectCard.jsx';
import ProjectModal from '../ProjectModal/ProjectModal.jsx';
import styles from './Projects.module.css';

// Seules les catégories contenant au moins un projet sont proposées en filtre.
const usedCategories = categories.filter((c) => projects.some((p) => p.category === c.id));

function plural(t, base, count) {
  const form = count === 0 ? 'zero' : count === 1 ? 'one' : 'other';
  return t(`${base}.${form}`, { count });
}

export default function Projects() {
  const { t, l, lang } = useI18n();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const [opened, setOpened] = useState(null); // { project, trigger }
  const searchId = useId();

  const searchOnly = useMemo(
    () => filterProjects(projects, { query, lang, categoriesById }),
    [query, lang],
  );
  const visible = useMemo(
    () => (selected.length ? searchOnly.filter((p) => selected.includes(p.category)) : searchOnly),
    [searchOnly, selected],
  );
  // Nombre de résultats par catégorie pour la recherche en cours.
  const counts = useMemo(() => {
    const map = {};
    searchOnly.forEach((p) => {
      map[p.category] = (map[p.category] ?? 0) + 1;
    });
    return map;
  }, [searchOnly]);

  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const reset = () => {
    setQuery('');
    setSelected([]);
  };
  const hasFilters = query.trim() !== '' || selected.length > 0;

  // Transition des filtres : seules les cartes qui apparaissent sont animées.
  const gridRef = useRef(null);
  const shownIds = useRef(null);
  useLayoutEffect(() => {
    const previous = shownIds.current;
    shownIds.current = new Set(visible.map((p) => p.id));
    const motion = getMotion();
    if (!previous || !gridRef.current || !motion) return;
    const entering = [...gridRef.current.querySelectorAll('[data-project]')].filter(
      (el) => !previous.has(el.dataset.project),
    );
    if (entering.length) {
      motion.gsap.fromTo(
        entering,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out', overwrite: true },
      );
    }
  }, [visible]);

  const open = useCallback((project, trigger) => setOpened({ project, trigger }), []);
  const close = useCallback(() => setOpened(null), []);

  return (
    <>
      {/* Galerie sombre dans les deux thèmes : on y force les tokens du thème sombre. */}
      <section id="projects" className={styles.projects} data-theme="dark" aria-labelledby="projects-title">
        <div className="container">
          <header className={styles.header} data-reveal>
            <h2 id="projects-title" className={styles.title}>
              {t('sections.projects')}
            </h2>
            <p className={styles.intro}>{t('projects.intro')}</p>
          </header>

          {projects.length === 0 ? (
            <p className={styles.empty}>{t('projects.noProjects')}</p>
          ) : (
            <>
              <div className={styles.toolbar} role="search" data-reveal>
                <div className={styles.search}>
                  <label htmlFor={searchId} className="visually-hidden">
                    {t('projects.searchLabel')}
                  </label>
                  <Search size={18} aria-hidden="true" className={styles.searchIcon} />
                  <input
                    id={searchId}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('projects.searchPlaceholder')}
                    autoComplete="off"
                    spellCheck="false"
                    enterKeyHint="search"
                  />
                  {query && (
                    <button type="button" className={styles.clear} onClick={() => setQuery('')}>
                      <X size={16} aria-hidden="true" />
                      <span className="visually-hidden">{t('projects.clearSearch')}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className={styles.filters} role="group" aria-label={t('projects.filterLabel')} data-reveal>
                <button
                  type="button"
                  className={styles.chip}
                  aria-pressed={selected.length === 0}
                  onClick={() => setSelected([])}
                >
                  {t('projects.all')}
                  <span className={styles.count}>{searchOnly.length}</span>
                </button>
                {usedCategories.map((c) => {
                  const active = selected.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={styles.chip}
                      aria-pressed={active}
                      onClick={() => toggle(c.id)}
                    >
                      {active && <Check size={14} aria-hidden="true" />}
                      {l(c.label)}
                      <span className={styles.count}>{counts[c.id] ?? 0}</span>
                      {active && <X size={14} aria-hidden="true" className={styles.chipRemove} />}
                    </button>
                  );
                })}
              </div>

              <div className={styles.status}>
                <p aria-live="polite" aria-atomic="true" className={styles.results}>
                  {plural(t, 'projects.results', visible.length)}
                </p>
                {hasFilters && (
                  <button type="button" className={styles.reset} onClick={reset}>
                    <RotateCcw size={14} aria-hidden="true" />
                    {t('projects.reset')}
                  </button>
                )}
              </div>

              {visible.length > 0 ? (
                <ul className={styles.grid} ref={gridRef}>
                  {visible.map((p) => (
                    <li key={p.id} data-reveal-item data-project={p.id}>
                      <ProjectCard project={p} onOpen={open} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className={styles.noResults}>
                  <p className={styles.noResultsTitle}>{t('projects.emptyTitle')}</p>
                  <p>{t('projects.emptyHint')}</p>
                  <button type="button" className={styles.reset} onClick={reset}>
                    <RotateCcw size={14} aria-hidden="true" />
                    {t('projects.reset')}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ProjectModal project={opened?.project ?? null} returnFocusTo={opened?.trigger} onClose={close} />
    </>
  );
}
