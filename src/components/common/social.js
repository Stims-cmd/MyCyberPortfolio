import { site } from '../../config/site.js';
import { externalUrl } from '../../utils/links.js';
import { GithubIcon, LinkedinIcon, MaltIcon, MaltMark } from './BrandIcons.jsx';

/**
 * Réseaux renseignés dans src/config/site.js (les valeurs vides sont ignorées).
 * wide : logo large, affiché dans un bouton allongé ; Mark : symbole compact facultatif.
 */
export const socialLinks = [
  { key: 'linkedin', url: externalUrl(site.social?.linkedin), Icon: LinkedinIcon },
  { key: 'github', url: externalUrl(site.social?.github), Icon: GithubIcon },
  { key: 'malt', url: externalUrl(site.social?.malt), Icon: MaltIcon, Mark: MaltMark, wide: true },
].filter((item) => item.url);
