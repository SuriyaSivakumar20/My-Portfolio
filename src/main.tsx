import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

/* Archivo (variable width: condensed for display, normal for text) + IBM Plex Mono for small notes */
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/ibm-plex-mono/latin-400.css';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
