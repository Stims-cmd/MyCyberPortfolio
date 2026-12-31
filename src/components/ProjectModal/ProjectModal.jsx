import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n.jsx';
import { GithubIcon } from '../common/BrandIcons.jsx';
import ProjectImage from '../ProjectCard/ProjectImage.jsx';
import ProjectMeta from '../ProjectCard/ProjectMeta.jsx';
import styles from './ProjectModal.module.css';

/**
 * Modale de détail d'un projet, basée sur <dialog> (showModal) :
 * piège à focus, touche Échap et arrière-plan inerte sont gérés par le
 * navigateur. On ajoute : verrouillage du défilement de la page, fermeture
 * au clic sur le fond, retour du focus sur la carte d'origine.
 */
export default function ProjectModal({ project, returnFocusTo, onClose }) {
  const { t, l } = useI18n();
  const dialogRef = useRef(null);
  // Refs : l'écouteur « close » reste stable même si les props changent.
  const onCloseRef = useRef(onClose);
  const returnFocusRef = useRef(returnFocusTo);
  onCloseRef.current = onClose;
  returnFocusRef.current = returnFocusTo;

  // Fermeture (bouton, Échap, clic sur le fond) : déverrouille la page et rend le focus.
  useEffect(() => {
    const dialog = dialogRef.current;
    const handleClose = () => {
      document.documentElement.style.overflow = '';
      onCloseRef.current?.();
      returnFocusRef.current?.focus({ preventScroll: true });
    };
    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
      document.documentElement.style.overflow = '';
    };
  }, []);

  // Ouverture : le navigateur place le focus sur le premier élément (bouton Fermer).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      document.documentElement.style.overflow = 'hidden';
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const close = () => dialogRef.current?.close();
  // Clic sur le fond (en dehors du contenu) : la cible est le <dialog> lui-même.
  const onBackdropClick = (e) => {
    if (e.target === dialogRef.current) close();
  };

  const objectives = project ? l(project.objectives, []) : [];
  const paragraphs = project ? String(l(project.presentation, '')).split(/\n\s*\n/).filter(Boolean) : [];
  const hasLinks = project && (project.github || project.links.length > 0);

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="project-modal-title" onClick={onBackdropClick}>
      {project && (
        <div className={styles.content}>
          <div className={styles.topbar}>
            <button type="button" className={styles.close} onClick={close}>
              <X size={20} aria-hidden="true" />
              <span className="visually-hidden">{t('modal.close')}</span>
            </button>
          </div>

          <ProjectImage project={project} className={styles.media} eager />

          <div className={styles.body}>
            <ProjectMeta project={project} />
            <h2 id="project-modal-title" className={styles.title}>
              {l(project.title)}
            </h2>
            {project.demo && <p className={styles.demoNotice}>{t('modal.demoNotice')}</p>}

            {paragraphs.length > 0 ? (
              <div className={styles.presentation}>
                {paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              project.summary && <p className={styles.presentation}>{l(project.summary)}</p>
            )}

            {project.role && (
              <section aria-labelledby="project-modal-role" className={styles.role}>
                <h3 id="project-modal-role" className={styles.subheading}>
                  {t('modal.role')}
                </h3>
                <p>{l(project.role)}</p>
              </section>
            )}

            <div className={styles.columns}>
              {Array.isArray(objectives) && objectives.length > 0 && (
                <section aria-labelledby="project-modal-objectives">
                  <h3 id="project-modal-objectives" className={styles.subheading}>
                    {t('modal.objectives')}
                  </h3>
                  <ul className={styles.objectives}>
                    {objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </section>
              )}

              {project.tools.length > 0 && (
                <section aria-labelledby="project-modal-tools">
                  <h3 id="project-modal-tools" className={styles.subheading}>
                    {t('modal.tools')}
                  </h3>
                  <ul className={styles.tools}>
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {hasLinks && (
              <section aria-labelledby="project-modal-links" className={styles.linksSection}>
                <h3 id="project-modal-links" className="visually-hidden">
                  {t('modal.links')}
                </h3>
                <ul className={styles.links}>
                  {project.github && (
                    <li>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.primaryLink}>
                        <GithubIcon size={18} />
                        {t('modal.github')}
                        <span className="visually-hidden"> {t('common.newTab')}</span>
                      </a>
                    </li>
                  )}
                  {project.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className={styles.secondaryLink}>
                        {l(link.label)}
                        <ExternalLink size={16} aria-hidden="true" />
                        <span className="visually-hidden"> {t('common.newTab')}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
