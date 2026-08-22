import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import { i18nReady } from '@/lib/i18n';
import '@/styles/index.css';
import App from '@/App';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found in index.html');

/*
 * Wait for i18next before the first render.
 *
 * Only de/fr visitors pay for this, and only one ~9 KB chunk: English is in the
 * entry bundle, so `i18nReady` is already resolved for them by the time this
 * runs. The alternative was a visible flash of English copy for every returning
 * German or French visitor.
 */
await i18nReady;

createRoot(container).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
