import '@fontsource/noto-sans-bengali/bengali-400.css';
import '@fontsource/noto-sans-bengali/bengali-600.css';
import '@fontsource/noto-sans-bengali/latin-400.css';
import '@fontsource/noto-sans-bengali/latin-600.css';
import '@fontsource/baloo-da-2/bengali-600.css';
import '@fontsource/baloo-da-2/latin-600.css';
import './ui/styles.css';
import { createRoot } from 'react-dom/client';
import { App } from './ui/App';
import { applyToDocument, getSettings } from './ui/settings';
import { armAmbient } from './world/ambient';

applyToDocument();
armAmbient(() => getSettings().ambient);
createRoot(document.getElementById('root')!).render(<App />);

// The APK serves its own files, so only the website needs the offline cache.
if ('serviceWorker' in navigator && import.meta.env.PROD && !window.MindVoice) {
  window.addEventListener('load', () => navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch((e) => console.warn('offline cache unavailable', e)));
}
