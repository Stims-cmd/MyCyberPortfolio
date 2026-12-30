# MyCyberPortfolio

Portfolio de Simon DUCHANAUD, étudiant en cybersécurité. Site statique : React et Vite, publié sur GitHub Pages.

> Développement par phases : voir `Claude.md`. Phases 1 à 7 terminées.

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
| Nom, accroche, e-mail, LinkedIn, GitHub, Malt, CV, portrait, alternance | `src/config/site.js` |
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

## Déploiement sur GitHub Pages

Le site est publié automatiquement par GitHub Actions (`.github/workflows/deploy.yml`) à chaque push sur la branche `main`. Aucun secret ni service payant n'est nécessaire.

Adresse : **https://stims-cmd.github.io/MyCyberPortfolio/**

### Configuration (une seule fois)

1. Le dépôt doit être **public** (GitHub Pages gratuit).
2. Sur GitHub : **Settings → Pages → Build and deployment → Source : « GitHub Actions »**.
   Si la source est « Deploy from a branch », le site afficherait les fichiers bruts du dépôt au lieu du site compilé.
3. Pousser sur `main` (ou fusionner une branche dans `main`).
4. Suivre la publication dans l'onglet **Actions** (environ 1 minute). L'URL apparaît dans le résumé du job `deploy`.

Pour republier sans modification : onglet **Actions → Déploiement GitHub Pages → Run workflow**.

### Ce que fait le workflow

1. Installe Node.js 22 et les dépendances exactes (`npm ci`, à partir de `package-lock.json`).
2. Compile avec le chemin de base `/<nom-du-dépôt>/` (déduit automatiquement : le site continue de fonctionner si le dépôt est renommé).
3. Copie `index.html` en `404.html` : une adresse inconnue affiche le portfolio au lieu de la page d'erreur de GitHub.
4. Publie le dossier `dist/`.

### Vérifier avant de publier

```bash
npm run build
npm run preview   # http://localhost:4173/MyCyberPortfolio/ — même chemin que sur GitHub Pages
```

GitHub Pages distingue les majuscules : `assets/cv/CV.pdf` et `assets/cv/cv.pdf` sont deux fichiers différents. Un fichier qui s'affiche en local (Windows) peut donc être introuvable en ligne si la casse du chemin ne correspond pas.

### Domaine personnel ou site `<compte>.github.io`

Le site est alors servi à la racine :

1. Dans `.github/workflows/deploy.yml`, remplacer `BASE_PATH: /${{ github.event.repository.name }}/` par `BASE_PATH: /`.
2. Pour un domaine personnel : **Settings → Pages → Custom domain**, puis configurer le DNS comme indiqué par GitHub.
3. Mettre à jour les URL absolues de `index.html` (`canonical`, `og:url`, `og:image`).

En local : `BASE_PATH=/ npm run build`.

### Aperçu du lien (LinkedIn, messageries)

`index.html` contient les balises Open Graph et l'image `public/og-image.png` (1200 × 630). LinkedIn garde l'aperçu en cache : après une modification, le rafraîchir avec le [Post Inspector](https://www.linkedin.com/post-inspector/).
