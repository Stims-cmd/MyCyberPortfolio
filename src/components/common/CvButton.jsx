import { Download } from 'lucide-react';
import { site } from '../../config/site.js';
import { assetUrl } from '../../utils/assets.js';
import { useAssetAvailable } from '../../hooks/useAssetAvailable.js';
import { useI18n } from '../../hooks/useI18n.jsx';
import styles from './CvButton.module.css';

/**
 * Bouton de téléchargement du CV. Tant que le PDF n'est pas présent (chemin
 * non renseigné ou fichier introuvable), affiche un état « bientôt disponible »
 * non cliquable au lieu d'un lien cassé.
 *
 * variant : 'primary' (hero) | 'compact' (en-tête)
 */
export default function CvButton({ variant = 'primary' }) {
  const { t, l } = useI18n();
  const file = l(site.cv?.file, null); // chemin unique ou { fr, en, es }
  const url = assetUrl(file);
  const status = useAssetAvailable(url);
  const className = `${styles.button} ${styles[variant]}`;

  if (status !== 'ok') {
    return (
      <span className={`${className} ${styles.unavailable}`} aria-disabled="true" title={t('cv.unavailable')}>
        <Download size={18} aria-hidden="true" />
        <span className={variant === 'compact' ? 'visually-hidden' : undefined}>{t('cv.unavailable')}</span>
        {variant === 'compact' && <span aria-hidden="true">{t('cv.short')}</span>}
      </span>
    );
  }

  const fileName = file.split('/').pop();
  return (
    <a className={className} href={url} download={fileName} type="application/pdf">
      <Download size={18} aria-hidden="true" />
      {variant === 'compact' ? (
        <>
          <span aria-hidden="true">{t('cv.short')}</span>
          <span className="visually-hidden">{t('cv.download')}</span>
        </>
      ) : (
        <span>{t('cv.download')}</span>
      )}
    </a>
  );
}
