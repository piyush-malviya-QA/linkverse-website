'use client';

import { useActionState } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import { submitEarlyAccess } from '@/utils/forms/actions';
import type { EarlyAccessApp, FormState } from '@/utils/forms/options';

const INITIAL: FormState = { status: 'idle' };

// Per-app wording. The form, server action and table are shared.
const COPY: Record<
  EarlyAccessApp,
  { done: string; noteLabel: string; notePlaceholder: string; button: string; pending: string; footnote: string }
> = {
  paisa: {
    done: 'We’ll email you the Android app as soon as it’s ready. No spam, and nothing else.',
    noteLabel: 'Your banks or anything we should know',
    notePlaceholder: 'e.g. HDFC, SBI and an ICICI credit card',
    button: 'Get early access',
    pending: 'Joining…',
    footnote: 'We only use your email to send you Paisa. The app itself never goes online.',
  },
  linkverse: {
    done: 'We’ll email you an invite to the LinkVerse Android test. No spam, and nothing else.',
    noteLabel: 'Your phone model or anything we should know',
    notePlaceholder: 'e.g. Pixel 8 on Android 15; I mostly save from YouTube and Chrome',
    button: 'Join the Android test',
    pending: 'Joining…',
    footnote: 'We only use your email to send you the LinkVerse test invite and updates about it.',
  },
};

const input =
  'w-full h-12 rounded-lg border border-border bg-background px-4 text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary';

export function EarlyAccessForm({ app, source = 'website' }: { app: EarlyAccessApp; source?: string }) {
  const [state, action, pending] = useActionState(submitEarlyAccess, INITIAL);
  const copy = COPY[app];

  if (state.status === 'success') {
    return (
      <div
        className={'flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center'}
        role="status"
      >
        <span className={'inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary'}>
          <Check className={'h-6 w-6'} />
        </span>
        <p className={'paisa-font-display text-2xl font-semibold'}>You&apos;re on the list</p>
        <p className={'text-muted-foreground max-w-sm'}>{copy.done}</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      className={'flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 md:p-8 text-left'}
    >
      <input type="hidden" name="app" value={app} />
      <input type="hidden" name="source" value={source} />
      <label className={'flex flex-col gap-2'}>
        <span className={'text-sm font-medium'}>Email</span>
        <input className={input} name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>
      <label className={'flex flex-col gap-2'}>
        <span className={'text-sm font-medium'}>
          Name <span className={'text-muted-foreground font-normal'}>(optional)</span>
        </span>
        <input className={input} name="name" autoComplete="name" maxLength={120} />
      </label>
      <label className={'flex flex-col gap-2'}>
        <span className={'text-sm font-medium'}>
          {copy.noteLabel} <span className={'text-muted-foreground font-normal'}>(optional)</span>
        </span>
        <textarea
          className={`${input} h-auto min-h-[96px] py-3 resize-y`}
          name="note"
          maxLength={1000}
          rows={3}
          placeholder={copy.notePlaceholder}
        />
      </label>
      {/* Honeypot: hidden from people, filled by bots. */}
      <input
        className={'absolute -left-[10000px] h-px w-px opacity-0'}
        name="lv_hp_check"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      {state.status === 'error' && (
        <p className={'rounded-lg bg-destructive/15 px-4 py-2 text-sm text-red-300'} role="alert">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={
          'mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-secondary px-6 text-base font-medium text-secondary-foreground hover:bg-secondary/90 disabled:opacity-70'
        }
      >
        {pending && <LoaderCircle className={'h-5 w-5 animate-spin'} />}
        {pending ? copy.pending : copy.button}
      </button>
      <p className={'text-xs text-muted-foreground text-center'}>{copy.footnote}</p>
    </form>
  );
}
