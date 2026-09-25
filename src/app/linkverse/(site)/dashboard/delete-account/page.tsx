'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { DashboardPageHeader } from '@/components/dashboard/layout/dashboard-page-header';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Confirmation } from '@/components/shared/confirmation/confirmation';
import { deleteAccount } from './actions';

export default function DeleteAccountPage() {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleConfirm() {
    setConfirmOpen(false);
    setDeleting(true);
    setError(null);
    // On success the action redirects, so only the error path returns here.
    const result = await deleteAccount();
    setError(result.error);
    setDeleting(false);
  }

  return (
    <main className="p-4 lg:gap-6 lg:p-8">
      <DashboardPageHeader pageTitle={'Delete account'} />
      <div className={'grid grid-cols-12'}>
        <Card
          className={'bg-background/50 backdrop-blur-[24px] border-border p-6 col-span-12 md:col-span-8 lg:col-span-6'}
        >
          <CardHeader className="p-0 space-y-0">
            <CardTitle className="pb-2">
              <span className={'text-xl font-medium'}>Permanently delete your LinkVerse account</span>
            </CardTitle>
          </CardHeader>
          <CardContent className={'p-0 flex flex-col gap-3 text-base leading-6 text-secondary'}>
            <p>This deletes your account and removes your links, collections, and devices from our servers.</p>
            <p>
              If you have LinkVerse Pro, your subscription is cancelled immediately and you won’t be charged again.
              Links stored only on your devices stay there.
            </p>
            <p>This cannot be undone.</p>
            {error && <p className={'text-sm text-destructive'}>{error}</p>}
          </CardContent>
          <CardFooter className={'p-0 pt-6'}>
            <Button
              variant={'destructive'}
              size={'sm'}
              className={'flex gap-2 text-sm rounded-sm'}
              disabled={deleting}
              onClick={() => setConfirmOpen(true)}
            >
              <Trash2 className={'h-4 w-4'} />
              {deleting ? 'Deleting…' : error ? 'Try again' : 'Delete my account'}
            </Button>
          </CardFooter>
        </Card>
      </div>
      <Confirmation
        isOpen={confirmOpen}
        title={'Delete your account?'}
        description={
          'Your account and everything stored on our servers will be deleted permanently, and any Pro subscription is cancelled immediately. This cannot be undone.'
        }
        confirmLabel={'Delete my account'}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
      />
    </main>
  );
}
