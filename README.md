# MyCyberPortfolio

Portfolio de Simon DUCHANAUD, étudiant en cybersécurité. Site statique : React et Vite, publié sur GitHub Pages.

> Développement par phases : voir `Claude.md`. Phase 1 (fondations) terminée.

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

## Chemin de base GitHub Pages

Le site est configuré pour `https://<compte>.github.io/MyCyberPortfolio/` (voir `vite.config.js`). Pour un site utilisateur ou un domaine personnel, compilez avec `BASE_PATH=/ npm run build`.
