'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LoginGradient } from '@/components/gradients/login-gradient';
import { LoginCardGradient } from '@/components/gradients/login-card-gradient';
import '@/styles/login.css';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';

// Landing page for signup-confirmation (and email-change) links from every
// surface: the mobile app, the browser extension and this site.
//
// Supabase has already confirmed the email by the time it redirects here; this
// page only reports the outcome. It arrives in one of two shapes:
//   * implicit flow (app, extension): #access_token=… on success, #error=… on
//     failure, in the URL fragment;
//   * PKCE flow (this site's signup): ?code=… on success, ?error=… on failure.
// Tokens in the fragment belong to the device that signed up, so they are
// never stored here, only scrubbed from the address bar.
//
// The URL must be read before any Supabase client exists: the browser client
// parses and strips auth params from the URL on creation, which would hide the
// outcome from this page (and try to adopt the other device's session).
function readOutcome() {
  const query = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const errorCode = hash.get('error_code') ?? query.get('error_code');
  return {
    failed: !!(hash.get('error') ?? query.get('error') ?? errorCode),
    expired: errorCode === 'otp_expired',
    code: query.get('code'),
  };
}

type State =
  | { kind: 'loading' }
  | { kind: 'confirmed'; signedIn: boolean }
  | { kind: 'failed'; expired: boolean };

export default function EmailConfirmedPage() {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    let active = true;
    const { failed, expired, code } = readOutcome();

    // Drop tokens / codes from the URL so they don't linger in history.
    if (window.location.hash || window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }

    if (failed) {
      setState({ kind: 'failed', expired });
      return;
    }
    if (!code) {
      setState({ kind: 'confirmed', signedIn: false });
      return;
    }
    // Only completes in the browser that started the signup; elsewhere the
    // email is still confirmed, the visitor just isn't signed in here.
    createClient().auth.exchangeCodeForSession(code).then(({ error }) => {
      if (active) setState({ kind: 'confirmed', signedIn: !error });
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <LoginGradient />
      <div className={'flex flex-col'}>
        <div
          className={
            'mx-auto mt-[112px] bg-background/80 w-[343px] md:w-[488px] gap-5 flex-col rounded-lg login-card-border backdrop-blur-[6px]'
          }
        >
          <LoginCardGradient />
          <div className={'px-6 md:px-16 pb-10 py-8 gap-6 flex flex-col items-center justify-center'}>
            <Image src={'/assets/icons/logo/linkverse-icon.svg'} alt={'LinkVerse'} width={72} height={72} />

            {state.kind === 'loading' && <p className={'text-muted-foreground text-sm'}>Checking your link…</p>}

            {state.kind === 'confirmed' && (
              <>
                <div className={'text-[24px] leading-[30px] font-medium text-center'}>Email confirmed</div>
                <p className={'text-sm text-muted-foreground text-center'}>
                  {state.signedIn
                    ? 'Your account is ready and you’re signed in.'
                    : 'Your account is ready. Go back to the LinkVerse app or extension and sign in.'}
                </p>
                <Button variant={'secondary'} className={'w-full'} asChild={true}>
                  <Link href={state.signedIn ? '/linkverse/dashboard' : '/linkverse/login'}>
                    {state.signedIn ? 'Go to your dashboard' : 'Sign in on the web'}
                  </Link>
                </Button>
              </>
            )}

            {state.kind === 'failed' && (
              <>
                <div className={'text-[24px] leading-[30px] font-medium text-center'}>
                  {state.expired ? 'This link has expired' : 'This link didn’t work'}
                </div>
                <p className={'text-sm text-muted-foreground text-center'}>
                  Confirmation links work once and expire after a while. If you already used this one, your email
                  is confirmed and you can sign in. Otherwise, sign up again with the same email to get a new link.
                </p>
                <div className={'w-full flex gap-3'}>
                  <Button variant={'secondary'} className={'flex-1'} asChild={true}>
                    <Link href={'/linkverse/login'}>Sign in</Link>
                  </Button>
                  <Button variant={'outline'} className={'flex-1 border-border'} asChild={true}>
                    <Link href={'/linkverse/signup'}>Sign up again</Link>
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
