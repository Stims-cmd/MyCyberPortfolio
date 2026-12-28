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
 * Outils : repris du CV et des projets. Niveaux : estimation volontairement basse
 * à partir des projets réalisés (déc. 2026), validée par Simon ; à ajuster librement.
 */
export const scale = {
  max: 4,
  // Libellés des paliers (légende du radar), dans src/translations/ : skills.levels.1..4
};

export const skills = [
  { id: 'network', category: 'network', level: 2, items: ['OPNsense', 'VLAN', 'DNS / DHCP', 'Wireshark'] },
  { id: 'soc', category: 'soc', level: 3, items: ['Graylog', 'Shuffle', 'MISP', 'Wazuh', 'Centreon', 'OpenSearch'] },
  { id: 'pentest', category: 'pentest', level: 2, items: ['Nmap', 'Burp Suite', 'Kali Linux', 'OSINT', 'Root-Me', 'CTF'] },
  { id: 'ai', category: 'ai', level: 1, items: [{ fr: 'Ollama (LLM en local)', en: 'Ollama (local LLM)', es: 'Ollama (LLM en local)' }] },
  { id: 'systems', category: 'systems', level: 2, items: ['Windows Server', 'Active Directory', 'Linux (Debian, AlmaLinux)'] },
  { id: 'cloud', category: 'cloud', level: 1, items: ['Docker', 'GitHub Actions', 'Ansible', 'Git'] },
];
