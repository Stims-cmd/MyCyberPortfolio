/**
 * Point d'entrée unique des données, déjà validées et normalisées.
 * Les composants importent depuis ce fichier, jamais directement les données brutes.
 */
import { categories, origins } from './categories.js';
import { projects as rawProjects } from './projects.js';
import { certifications as rawCertifications } from './certifications.js';
import { skills as rawSkills, scale } from './skills.js';
import { experience as rawExperience } from './experience.js';
import { about } from './about.js';
import {
  normalizeProjects,
  normalizeCertifications,
  normalizeSkills,
  normalizeExperience,
} from '../utils/validate.js';

export { categories, origins, scale, about };
export const categoriesById = Object.fromEntries(categories.map((c) => [c.id, c]));
export const projects = normalizeProjects(rawProjects);
export const certifications = normalizeCertifications(rawCertifications);
export const skills = normalizeSkills(rawSkills, scale.max);
export const experience = normalizeExperience(rawExperience);
