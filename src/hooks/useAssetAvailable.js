import { useEffect, useState } from 'react';

/**
 * Vérifie qu'un fichier statique existe réellement (requête HEAD), afin de ne
 * jamais proposer un lien de téléchargement cassé.
 * Renvoie 'missing' si aucun chemin, puis 'checking' → 'ok' | 'missing'.
 */
export function useAssetAvailable(url) {
  const [state, setState] = useState(url ? 'checking' : 'missing');

  useEffect(() => {
    if (!url) {
      setState('missing');
      return undefined;
    }
    let cancelled = false;
    setState('checking');
    fetch(url, { method: 'HEAD', cache: 'no-cache' })
      .then((res) => {
        // Le serveur de dev Vite renvoie index.html (200) pour un fichier absent :
        // on vérifie donc aussi que la réponse n'est pas une page HTML.
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setState(res.ok && !type.includes('text/html') ? 'ok' : 'missing');
      })
      .catch(() => !cancelled && setState('missing'));
    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}
