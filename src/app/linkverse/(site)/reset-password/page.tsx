'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LoginGradient } from '@/components/gradients/login-gradient';
import { LoginCardGradient } from '@/components/gradients/login-card-gradient';
import '@/styles/login.css';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { APP_SCHEME } from '@/constants/links';
import { CheckCircle2, Circle } from 'lucide-react';

type Mode = 'loading' | 'request' | 'form' | 'done' | 'error';

const rules = [
  { label: 'At least 12 characters', test: (v: string) => v.length >= 12 },
  { label: 'An uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { label: 'A lowercase letter', test: (v: string) => /[a-z]/.test(v) },
  { label: 'A number', test: (v: string) => /[0-9]/.test(v) },
];

export default function ResetPasswordPage() {
  const supabase = useMemo(() => createClient(), []);
  const { toast } = useToast();
  const [mode, setMode] = useState<Mode>('loading');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    // A recovery session may arrive via onAuthStateChange (PASSWORD_RECOVERY).
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setMode('form');
    });

    async function init() {
      const params = new URLSearchParams(window.location.search);
      if (params.get('error')) {
        if (active) setMode('error');
        return;
      }
      const code = params.get('code');
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        if (active) setMode('form');
        return;
      }
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (active) setMode(error ? 'error' : 'form');
        return;
      }
      if (active) setMode('request');
    }

    init();
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [supabase]);

  const meetsAll = rules.every((r) => r.test(password));

  async function handleUpdate() {
    if (!meetsAll) {
      toast({ description: 'Please meet all password requirements.', variant: 'destructive' });
      return;
    }
    if (password !== confirm) {
      toast({ description: 'Passwords do not match.', variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSubmitting(false);
    if (error) {
      toast({ description: error.message || 'Could not update password.', variant: 'destructive' });
      return;
    }
    setMode('done');
  }

  async function handleRequest() {
    if (!email) {
      toast({ description: 'Enter your email address.', variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/linkverse/reset-password`,
    });
    setSubmitting(false);
    if (error) {
      toast({ description: error.message || 'Could not send reset email.', variant: 'destructive' });
      return;
    }
    toast({ description: 'Check your inbox for a password reset link.' });
  }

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

            {mode === 'loading' && <p className={'text-muted-foreground text-sm'}>Verifying your link…</p>}

            {mode === 'error' && (
              <>
                <div className={'text-[24px] leading-[30px] font-medium text-center'}>Reset link expired</div>
                <p className={'text-sm text-muted-foreground text-center'}>
                  This password reset link is invalid or has expired. Request a new one below.
                </p>
                <Button variant={'secondary'} className={'w-full'} onClick={() => setMode('request')}>
                  Request a new link
                </Button>
              </>
            )}

            {mode === 'request' && (
              <>
                <div className={'text-[24px] leading-[30px] font-medium text-center'}>Reset your password</div>
                <p className={'text-sm text-muted-foreground text-center'}>
                  Enter your account email and we’ll send you a reset link.
                </p>
                <div className={'w-full flex flex-col gap-2'}>
                  <Label htmlFor={'email'}>Email</Label>
                  <Input
                    id={'email'}
                    type={'email'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={'you@example.com'}
                  />
                </div>
                <Button variant={'secondary'} className={'w-full'} disabled={submitting} onClick={handleRequest}>
                  {submitting ? 'Sending…' : 'Send reset link'}
                </Button>
              </>
            )}

            {mode === 'form' && (
              <>
                <div className={'text-[24px] leading-[30px] font-medium text-center'}>Set a new password</div>
                <div className={'w-full flex flex-col gap-2'}>
                  <Label htmlFor={'password'}>New password</Label>
                  <Input
                    id={'password'}
                    type={'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={'••••••••••••'}
                  />
                </div>
                <div className={'w-full flex flex-col gap-2'}>
                  <Label htmlFor={'confirm'}>Confirm password</Label>
                  <Input
                    id={'confirm'}
                    type={'password'}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder={'••••••••••••'}
                  />
                </div>
                <ul className={'w-full flex flex-col gap-1.5'}>
                  {rules.map((r) => {
                    const ok = r.test(password);
                    return (
                      <li key={r.label} className={'flex items-center gap-2 text-sm'}>
                        {ok ? (
                          <CheckCircle2 className={'h-4 w-4 text-[#34D399]'} />
                        ) : (
                          <Circle className={'h-4 w-4 text-muted-foreground'} />
                        )}
                        <span className={ok ? 'text-foreground' : 'text-muted-foreground'}>{r.label}</span>
                      </li>
                    );
                  })}
                </ul>
                <Button variant={'secondary'} className={'w-full'} disabled={submitting} onClick={handleUpdate}>
                  {submitting ? 'Updating…' : 'Update password'}
                </Button>
              </>
            )}

            {mode === 'done' && (
              <>
                <div className={'text-[24px] leading-[30px] font-medium text-center'}>Password updated</div>
                <p className={'text-sm text-muted-foreground text-center'}>
                  Your password has been changed. You can now sign in on the LinkVerse app, extension, or here.
                </p>
                <Button variant={'secondary'} className={'w-full'} asChild={true}>
                  <a href={APP_SCHEME}>Open the LinkVerse app</a>
                </Button>
                <Link href={'/linkverse/login'} className={'text-sm text-muted-foreground hover:text-foreground'}>
                  Sign in on the web
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
