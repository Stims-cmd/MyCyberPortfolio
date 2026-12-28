/**
 * Compétences affichées dans le diagramme radar.
 *
 * `level` : niveau de 0 à `scale.max`, ou `null` tant qu'il n'est PAS FOURNI.
 * Ne jamais renseigner un niveau qui ne reflète pas la réalité.
 * Tant qu'un niveau vaut `null`, le radar affiche un état neutre.
 *
 * `items` : liste textuelle accessible des compétences de la thématique
 * (outils, notions), affichée à côté du radar. Chaîne simple ou { fr, en, es }.
 *
 * Outils : repris du CV et des projets. Niveaux : à renseigner par Simon (aucun niveau inventé).
 */
export const scale = {
  max: 4,
  // Libellés des paliers (légende du radar), dans src/translations/ : skills.levels.1..4
};

export const skills = [
  { id: 'network', category: 'network', level: null, items: ['OPNsense', 'VLAN', 'DNS / DHCP', 'Wireshark'] },
  { id: 'soc', category: 'soc', level: null, items: ['Graylog', 'Shuffle', 'MISP', 'Wazuh', 'Centreon'] },
  { id: 'pentest', category: 'pentest', level: null, items: ['Nmap', 'Burp Suite', 'Root-Me', 'CTF'] },
  { id: 'ai', category: 'ai', level: null, items: [{ fr: 'Ollama (LLM en local)', en: 'Ollama (local LLM)', es: 'Ollama (LLM en local)' }] },
  { id: 'systems', category: 'systems', level: null, items: ['Windows Server', 'Active Directory', 'Linux (Debian, AlmaLinux)'] },
  { id: 'cloud', category: 'cloud', level: null, items: ['Ansible', 'Git'] },
];
