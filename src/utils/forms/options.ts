// Shared by the form components (client) and the server actions.

export const CONTACT_CATEGORIES = ['feature_request', 'idea', 'complaint'] as const;
export type ContactCategory = (typeof CONTACT_CATEGORIES)[number];

export const CONTACT_CATEGORY_LABELS: Record<ContactCategory, { label: string; hint: string; placeholder: string }> = {
  feature_request: {
    label: 'Feature request',
    hint: 'Something an existing app should do',
    placeholder: 'What should the app do, and what would it help you with?',
  },
  idea: {
    label: 'Idea to share',
    hint: 'A problem a small tool could solve',
    placeholder: 'What’s the problem, and how do you deal with it today?',
  },
  complaint: {
    label: 'Complaint',
    hint: 'Something broke or annoyed you',
    placeholder: 'What happened? Include the app version and device if you can.',
  },
};

export const CONTACT_APPS = ['linkverse', 'paisa', 'general'] as const;
export type ContactApp = (typeof CONTACT_APPS)[number];

export const CONTACT_APP_LABELS: Record<ContactApp, string> = {
  linkverse: 'LinkVerse',
  paisa: 'Paisa',
  general: 'Something else',
};

export const EARLY_ACCESS_APPS = ['paisa', 'linkverse'] as const;
export type EarlyAccessApp = (typeof EARLY_ACCESS_APPS)[number];

export type FormState = { status: 'idle' } | { status: 'success' } | { status: 'error'; message: string };

// Short aliases the apps use in links (?type=feature).
const TYPE_ALIASES: Record<string, ContactCategory> = {
  feature: 'feature_request',
  feature_request: 'feature_request',
  idea: 'idea',
  complaint: 'complaint',
  problem: 'complaint',
  bug: 'complaint',
};

export function parseCategory(value: string | string[] | undefined): ContactCategory | undefined {
  return typeof value === 'string' ? TYPE_ALIASES[value.toLowerCase()] : undefined;
}

export function parseApp(value: string | string[] | undefined): ContactApp | undefined {
  return typeof value === 'string' && (CONTACT_APPS as readonly string[]).includes(value.toLowerCase())
    ? (value.toLowerCase() as ContactApp)
    : undefined;
}

// Free-form `from` tag (e.g. "app", "app-android"), kept short and safe for storage.
export function parseSource(value: string | string[] | undefined): string | undefined {
  return typeof value === 'string' && /^[a-z0-9_-]{1,32}$/i.test(value) ? value : undefined;
}
