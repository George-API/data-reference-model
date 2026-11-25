import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { prefetch } from './lib/api.ts';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-serif/latin-400.css';
import './styles.css';

// Every view reads from the same few datasets; fetch them once, up front, so the first visit to
// any tab renders from cache instead of a loading state. Per-entry and filtered queries load on demand.
prefetch(['/meta', '/assets?', '/model', '/paths']);

// Start only once the interface faces are ready, so text never reflows when a web font swaps in.
// They are served locally, so this is milliseconds; the cap keeps a slow disk from blocking the app.
const FACES = ['400', '500', '600', '700'].map((w) => `${w} 1em "IBM Plex Sans"`).concat(['400 1em "IBM Plex Mono"', '500 1em "IBM Plex Mono"', '400 1em "IBM Plex Serif"']);
const fontsReady = Promise.all(FACES.map((f) => document.fonts.load(f)));
void Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
);
