// External install destinations + app deep-link scheme, shared across the
// marketing site. Update these once the store listings are live.
export const CHROME_STORE_URL = 'https://chromewebstore.google.com/';
export const APP_STORE_URL = 'https://apps.apple.com/';
export const PLAY_STORE_URL = 'https://play.google.com/store';
export const APP_SCHEME = 'linkverse://';
export const SUPPORT_EMAIL = 'support@geassforge.com';

// The LinkVerse Android app is still in testing and has no public Play Store
// listing, so its call-to-action goes to the same early-access form Paisa uses.
// Swap in PLAY_STORE_URL once the listing is live. iOS is not available yet.
export const ANDROID_BETA_URL = '/linkverse/early-access';

// Paisa has no store listing yet, so its install call-to-action goes to the
// early-access signup form. Swap in the Play Store listing URL once it is live.
export const PAISA_EARLY_ACCESS_URL = '/paisa/early-access';
