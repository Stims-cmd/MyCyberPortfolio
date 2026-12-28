/**
 * Certifications et formations complémentaires.
 * Aucune vraie certification n'est renseignée pour l'instant : ne pas en inventer.
 *
 * ⚠️ Les entrées `demo: true` sont des DONNÉES FICTIVES DE DÉMONSTRATION,
 * affichées uniquement en développement (`npm run dev`), jamais dans le site
 * compilé. Supprimez-les lorsque les vraies certifications sont ajoutées.
 *
 * Modèle (seuls id, name et issuer sont obligatoires) :
 * {
 *   id: 'identifiant-stable',
 *   name: { fr, en, es },                 // ou une simple chaîne si le nom ne se traduit pas
 *   issuer: 'Organisme émetteur',
 *   logo: 'assets/certifications/logo.svg', // dans public/, casse exacte
 *   issued: '2026-05',                      // facultatif, AAAA-MM
 *   expires: null,                          // facultatif, AAAA-MM
 *   verifyUrl: 'https://...',               // facultatif
 *   description: { fr, en, es },            // facultatif
 *   featured: true,                         // affiché sous le hero
 * }
 */
export const certifications = [
  {
    id: 'demo-certification',
    demo: true,
    name: {
      fr: '[Démo] Certification fictive',
      en: '[Demo] Fictional certification',
      es: '[Demo] Certificación ficticia',
    },
    issuer: '[Démo] Organisme fictif',
    issued: '2026-06',
    description: {
      fr: 'Entrée de démonstration : vérifie l’affichage d’une certification complète.',
      en: 'Demo entry: checks how a complete certification is displayed.',
      es: 'Entrada de demostración: comprueba la visualización de una certificación completa.',
    },
    verifyUrl: 'https://example.com/demo-verification',
  },
  {
    id: 'demo-certification-minimale',
    demo: true,
    name: '[Démo] Certification minimale',
    issuer: '[Démo] Organisme fictif',
    featured: false,
  },
];
