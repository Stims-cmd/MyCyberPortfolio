import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Polices auto-hébergées (aucun appel à un service externe), sous-ensemble latin
// suffisant pour le français, l'anglais et l'espagnol.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import './styles/global.css';

import { I18nProvider } from './hooks/useI18n.jsx';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
);
