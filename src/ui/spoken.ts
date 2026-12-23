import { createVoices } from '../narration/voices';
import { getSettings } from './settings';

/**
 * Whether the app itself reads aloud now. If it does, a screen reader is not told of each change as well,
 * because two voices at once are harder to follow than none. If it does not, the screen reader is told.
 */
export const spoken = () => !getSettings().muted && createVoices().some((v) => v.canSpeak({ audio: null }));
/** For `aria-live` on words that the app also says. */
export const live = () => (spoken() ? 'off' : 'polite');
