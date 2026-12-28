/**
 * Après la compilation : copie dist/index.html en dist/404.html.
 * GitHub Pages sert 404.html pour toute adresse inconnue : le visiteur voit
 * alors le portfolio (les ressources utilisent des chemins absolus incluant
 * le chemin de base) au lieu de la page d'erreur générique de GitHub.
 */
import { copyFileSync, existsSync } from 'node:fs';

if (!existsSync('dist/index.html')) {
  console.error('postbuild : dist/index.html introuvable.');
  process.exit(1);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log('postbuild : dist/404.html créé.');
