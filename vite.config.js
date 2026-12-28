import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Chemin de publication sur GitHub Pages.
// - Dépôt de projet  (https://<user>.github.io/MyCyberPortfolio/) : '/MyCyberPortfolio/'
// - Site utilisateur (https://<user>.github.io/) ou domaine perso   : '/'
// Peut être surchargé sans modifier ce fichier : BASE_PATH=/ npm run build
const base = process.env.BASE_PATH ?? '/MyCyberPortfolio/';

export default defineConfig({
  base,
  plugins: [react()],
});
