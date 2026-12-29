/**
 * Certifications et formations complémentaires.
 * Ne jamais inventer de certification.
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
 *   featured: true,                         // affiché sous le hero (certifications obtenues uniquement)
 *   status: 'obtained',                     // 'obtained' (défaut) | 'preparing' (en cours de préparation)
 *   target: '2027-02',                      // facultatif, AAAA-MM : date visée si 'preparing'
 * }
 *
 * Une fois une certification obtenue : passer `status` à 'obtained' (ou le
 * supprimer), renseigner `issued`, le logo et le lien de vérification.
 */
export const certifications = [
  {
    id: 'stormshield-csna',
    name: 'CSNA — Certified Stormshield Network Administrator',
    issuer: 'Stormshield',
    logo: 'assets/certifications/stormshield-csna.png',
    status: 'preparing',
    target: '2027-02',
    description: {
      fr: 'Certification réseau consacrée à l’administration des pare-feux Stormshield.',
      en: 'Network certification covering the administration of Stormshield firewalls.',
      es: 'Certificación de redes dedicada a la administración de los cortafuegos Stormshield.',
    },
  },
];
