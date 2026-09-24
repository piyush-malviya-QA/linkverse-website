// External install destinations + app deep-link scheme, shared across the
// marketing site. Update these once the store listings are live.
export const CHROME_STORE_URL = 'https://chromewebstore.google.com/';
export const APP_STORE_URL = 'https://apps.apple.com/';
export const PLAY_STORE_URL = 'https://play.google.com/store';
export const APP_SCHEME = 'linkverse://';
export const SUPPORT_EMAIL = 'support@geassforge.com';

// Paisa has no store listing yet, so its install call-to-action asks for early
// access by email. Swap in the Play Store listing URL once it is live.
export const PAISA_EARLY_ACCESS_URL = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Paisa early access')}`;
