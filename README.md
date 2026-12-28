# MyCyberPortfolio

Portfolio de Simon DUCHANAUD, étudiant en cybersécurité. Site statique : React et Vite, publié sur GitHub Pages.

> Développement par phases : voir `Claude.md`. Phases 1 à 6 terminées.

## Démarrer

```bash
npm install
npm run dev       # http://localhost:5173/MyCyberPortfolio/
npm run build     # génère dist/
npm run preview   # sert dist/ comme sur GitHub Pages
```

## Où modifier le contenu

Aucun composant n'est à modifier pour mettre à jour le contenu :

| Quoi | Fichier |
| --- | --- |
| Nom, accroche, e-mail, LinkedIn, GitHub, CV, portrait, alternance | `src/config/site.js` |
| Catégories de projets | `src/data/categories.js` |
| Projets | `src/data/projects.js` |
| Certifications | `src/data/certifications.js` |
| Compétences (radar) | `src/data/skills.js` |
| Formation et parcours | `src/data/experience.js` |
| Textes « À propos » | `src/data/about.js` |
| Textes de l'interface (FR / EN / ES) | `src/translations/*.json` |

- Une valeur à `null` signifie que l'information n'a pas encore été fournie : l'élément est simplement masqué.
- Les fichiers (photo, CV, logos, images de projets) vont dans `public/assets/…`. Ils sont référencés sans `/` initial, par exemple `assets/cv/CV.pdf`. **Respectez la casse exacte** : GitHub Pages distingue les majuscules des minuscules.
- Les projets `demo: true` ne s'affichent qu'en développement. Ils sont exclus du site compilé.

## Images : recommandations

Les images sont servies telles quelles (pas de traitement au build). Pour un site rapide :

| Image | Format | Dimensions conseillées | Poids visé |
| --- | --- | --- | --- |
| Portrait (`assets/profile/`) | WebP (ou JPEG) | 900 × 1100 px environ | < 150 ko |
| Projets (`assets/projects/`) | WebP | 1280 × 800 px (ratio 16:10) | < 200 ko |
| Logos de certification | SVG, sinon PNG/WebP | 160 × 160 px | < 30 ko |

Conversion possible avec [Squoosh](https://squoosh.app) (gratuit, dans le navigateur). Les images sont chargées en différé (`loading="lazy"`), sauf dans la modale ouverte.

## Animations

GSAP et ScrollTrigger sont chargés à la demande, après le premier affichage, et jamais si le visiteur a activé « réduire les animations », le mode économie de données, ou sur un appareil peu puissant. Les animations se déclarent dans le HTML avec `data-reveal` (un élément) ou `data-reveal-item` (éléments en cascade) ; voir `src/hooks/useScrollAnimations.js`. Le contenu reste visible si elles ne se lancent pas.

## Langues (FR / EN / ES)

- Textes de l'interface : `src/translations/fr.json`, `en.json`, `es.json`. Les trois fichiers doivent avoir les mêmes clés ; une clé absente retombe sur le français (avertissement dans la console en développement).
- Contenus (projets, compétences, parcours, À propos, configuration) : champs `{ fr, en, es }` directement dans les fichiers de données. Une langue manquante retombe sur le français. Une simple chaîne (nom d'outil, d'organisme…) est affichée telle quelle dans toutes les langues.
- Langue au chargement : paramètre d'URL `?lang=en`, sinon le choix mémorisé du visiteur, sinon la langue du navigateur (`detectBrowserLanguage` dans `site.js`), sinon `defaultLanguage`.
- Pour partager le portfolio dans une langue précise : `https://<compte>.github.io/MyCyberPortfolio/?lang=en` (ou `es`).
- Un CV par langue est possible : `cv.file: { fr: '…', en: '…', es: '…' }` dans `site.js`.

## Chemin de base GitHub Pages

Le site est configuré pour `https://<compte>.github.io/MyCyberPortfolio/` (voir `vite.config.js`). Pour un site utilisateur ou un domaine personnel, compilez avec `BASE_PATH=/ npm run build`.
