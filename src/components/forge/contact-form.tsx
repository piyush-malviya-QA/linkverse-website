'use client';

import { useActionState, useState } from 'react';
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react';
import { submitContact } from '@/utils/forms/actions';
import {
  CONTACT_APP_LABELS,
  CONTACT_APPS,
  CONTACT_CATEGORIES,
  CONTACT_CATEGORY_LABELS,
  type ContactApp,
  type ContactCategory,
  type FormState,
} from '@/utils/forms/options';
import { SUPPORT_EMAIL } from '@/constants/links';

const INITIAL: FormState = { status: 'idle' };

export function ContactForm({
  defaultCategory = 'idea',
  defaultApp = 'general',
  source = 'website',
}: {
  defaultCategory?: ContactCategory;
  defaultApp?: ContactApp;
  source?: string;
}) {
  const [state, action, pending] = useActionState(submitContact, INITIAL);
  const [category, setCategory] = useState<ContactCategory>(defaultCategory);

  if (state.status === 'success') {
    return (
      <div className="cf cf-done" role="status">
        <span className="cf-done-icon">
          <Check size={22} />
        </span>
        <p className="cf-done-title">Got it — thank you.</p>
        <p className="cf-done-body">We read every message. If a reply is needed, it’ll come to the email you gave.</p>
      </div>
    );
  }

  return (
    <form className="cf" action={action}>
      <fieldset className="cf-cats">
        <legend className="cf-label">What’s this about?</legend>
        {CONTACT_CATEGORIES.map((c) => (
          <label key={c} className="cf-cat" data-active={category === c}>
            <input type="radio" name="category" value={c} checked={category === c} onChange={() => setCategory(c)} />
            <span className="cf-cat-title">{CONTACT_CATEGORY_LABELS[c].label}</span>
            <span className="cf-cat-hint">{CONTACT_CATEGORY_LABELS[c].hint}</span>
          </label>
        ))}
      </fieldset>

      <div className="cf-row">
        <label className="cf-field">
          <span className="cf-label">App</span>
          <select className="cf-input" name="app" defaultValue={defaultApp}>
            {CONTACT_APPS.map((a) => (
              <option key={a} value={a}>
                {CONTACT_APP_LABELS[a]}
              </option>
            ))}
          </select>
        </label>
        <label className="cf-field">
          <span className="cf-label">
            Name <em>(optional)</em>
          </span>
          <input className="cf-input" name="name" autoComplete="name" maxLength={120} />
        </label>
      </div>

      <label className="cf-field">
        <span className="cf-label">Email</span>
        <input className="cf-input" name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>

      <label className="cf-field">
        <span className="cf-label">Message</span>
        <textarea
          className="cf-input cf-textarea"
          name="message"
          required
          minLength={5}
          maxLength={5000}
          rows={6}
          placeholder={CONTACT_CATEGORY_LABELS[category].placeholder}
        />
      </label>

      {/* Honeypot: hidden from people, filled by bots. */}
      <input className="cf-hp" name="lv_hp_check" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="source" value={source} />

      {state.status === 'error' && (
        <p className="cf-error" role="alert">
          {state.message}
        </p>
      )}

      <div className="cf-actions">
        <button className="btn btn--ember btn--lg" type="submit" disabled={pending}>
          {pending ? <LoaderCircle size={18} className="cf-spin" /> : <ArrowUpRight size={18} />}
          {pending ? 'Sending…' : 'Send message'}
        </button>
        <p className="cf-alt">
          or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </div>
    </form>
  );
}
