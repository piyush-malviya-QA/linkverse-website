'use server';

import { headers } from 'next/headers';
import { createAdminClient } from '@/utils/supabase/admin';
import {
  CONTACT_APPS,
  CONTACT_CATEGORIES,
  EARLY_ACCESS_APPS,
  type ContactApp,
  type ContactCategory,
  type EarlyAccessApp,
  type FormState,
} from '@/utils/forms/options';

const SERVER_ERROR: FormState = {
  status: 'error',
  message: 'Something went wrong on our side. Please try again in a moment.',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string, max: number): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

// Hidden field that people never see; bots that fill every input trip it.
// Pretend success so they don't retry. The name is deliberately meaningless:
// a name like "company" gets filled by browser/password-manager autofill,
// which silently dropped real submissions.
function isBot(formData: FormData) {
  if (field(formData, 'lv_hp_check', 200) === '') return false;
  console.warn('form honeypot tripped; submission discarded');
  return true;
}

function isOneOf<T extends string>(list: readonly T[], value: string): value is T {
  return (list as readonly string[]).includes(value);
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: 'success' };

  const category = field(formData, 'category', 32);
  const app = field(formData, 'app', 32) || 'general';
  const name = field(formData, 'name', 120);
  const email = field(formData, 'email', 254);
  const message = field(formData, 'message', 5000);
  const source = field(formData, 'source', 64) || 'website';

  if (!isOneOf(CONTACT_CATEGORIES, category)) return { status: 'error', message: 'Pick what this is about.' };
  if (!isOneOf(CONTACT_APPS, app)) return { status: 'error', message: 'Pick which app this is about.' };
  if (!EMAIL_RE.test(email)) return { status: 'error', message: 'Enter a valid email so we can reply.' };
  if (message.length < 5) return { status: 'error', message: 'Tell us a little more in the message.' };

  try {
    const userAgent = ((await headers()).get('user-agent') ?? '').slice(0, 512);
    const { error } = await createAdminClient()
      .from('contact_submissions')
      .insert({
        category: category satisfies ContactCategory,
        app: app satisfies ContactApp,
        name: name || null,
        email,
        message,
        source,
        user_agent: userAgent || null,
      });

    if (error) {
      console.error('contact_submissions insert failed:', error);
      return SERVER_ERROR;
    }
    return { status: 'success' };
  } catch (err) {
    // Don't let a config or network failure crash the page; show the form's error instead.
    console.error('submitContact failed:', err);
    return SERVER_ERROR;
  }
}

export async function submitEarlyAccess(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: 'success' };

  const app = field(formData, 'app', 32);
  const name = field(formData, 'name', 120);
  const email = field(formData, 'email', 254);
  const note = field(formData, 'note', 1000);
  const source = field(formData, 'source', 64) || 'website';

  if (!isOneOf(EARLY_ACCESS_APPS, app)) return { status: 'error', message: 'Unknown app.' };
  if (!EMAIL_RE.test(email)) return { status: 'error', message: 'Enter a valid email address.' };

  try {
    const { error } = await createAdminClient()
      .from('early_access_signups')
      .insert({ app: app satisfies EarlyAccessApp, email, name: name || null, note: note || null, source });

    // 23505 = unique violation: this email already asked for this app. Treat it as success.
    if (error && error.code !== '23505') {
      console.error('early_access_signups insert failed:', error);
      return SERVER_ERROR;
    }
    return { status: 'success' };
  } catch (err) {
    console.error('submitEarlyAccess failed:', err);
    return SERVER_ERROR;
  }
}
