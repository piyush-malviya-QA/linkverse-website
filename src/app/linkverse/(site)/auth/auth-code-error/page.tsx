import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'LinkVerse — Link error',
};

export default function AuthCodeErrorPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center px-6 py-12 gap-6 text-center">
      <h1 className="text-2xl font-medium">This link didn’t work</h1>
      <p className="max-w-md text-muted-foreground">
        The confirmation or sign-in link is invalid or has expired. Please request a new one, or try signing in
        again.
      </p>
      <div className="flex gap-4">
        <Button variant={'secondary'} asChild={true}>
          <Link href={'/linkverse/login'}>Back to sign in</Link>
        </Button>
        <Button variant={'outline'} className={'border-border'} asChild={true}>
          <Link href={'/linkverse/reset-password'}>Reset password</Link>
        </Button>
      </div>
    </div>
  );
}
