import '@fontsource/hind-siliguri/bengali-400.css';
import '@fontsource/hind-siliguri/bengali-600.css';
import '@fontsource/hind-siliguri/latin-400.css';
import '@fontsource/hind-siliguri/latin-600.css';
import '@fontsource/tiro-bangla/bengali-400.css';
import '@fontsource/tiro-bangla/latin-400.css';
import './ui/styles.css';
import { createRoot } from 'react-dom/client';
import { App } from './ui/App';
import { applyToDocument } from './ui/settings';

applyToDocument();
createRoot(document.getElementById('root')!).render(<App />);

// The APK serves its own files, so only the website needs the offline cache.
if ('serviceWorker' in navigator && import.meta.env.PROD && !window.MindVoice) {
  window.addEventListener('load', () => navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch((e) => console.warn('offline cache unavailable', e)));
}
