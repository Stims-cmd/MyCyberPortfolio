import { site } from '../../config/site.js';
import { externalUrl } from '../../utils/links.js';
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx';

/** Réseaux renseignés dans src/config/site.js (les valeurs vides sont ignorées). */
export const socialLinks = [
  { key: 'linkedin', url: externalUrl(site.social?.linkedin), Icon: LinkedinIcon },
  { key: 'github', url: externalUrl(site.social?.github), Icon: GithubIcon },
].filter((item) => item.url);
