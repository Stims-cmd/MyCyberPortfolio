/**
 * Formation et parcours (timeline). Rien n'est renseigné pour l'instant :
 * ne pas inventer d'école, de diplôme, de date ou d'entreprise.
 *
 * Modèle d'une entrée :
 * {
 *   id: 'identifiant-stable',
 *   type: 'education',               // 'education' | 'experience'
 *   title: { fr, en, es },           // diplôme ou poste
 *   organization: 'Nom de l’établissement ou de l’entreprise',
 *   location: 'Ville',               // facultatif
 *   start: '2025-09',                // AAAA-MM
 *   end: null,                       // AAAA-MM, ou null = en cours
 *   description: { fr, en, es },     // facultatif
 *   modules: [{ fr, en, es }],       // facultatif : modules de cours
 * }
 */
export const experience = [];
