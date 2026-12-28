/**
 * Certifications et formations complémentaires.
 * Aucune certification n'est renseignée pour l'instant : ne pas en inventer.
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
export const certifications = [];
