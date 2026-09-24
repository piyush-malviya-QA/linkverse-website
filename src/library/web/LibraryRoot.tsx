'use client'

// Web-owned counterpart of the extension's App.tsx: always the full-page
// library surface. The server page already checked the session, so there is
// no AuthScreen; losing the session mid-visit sends the user back to /login.
//
// The library only renders once get_sync_access says the account is Pro and
// has accepted the storage notice; otherwise SyncGate explains why. If access
// changes mid-visit (backend.ts sees a 42501), the store re-checks and this
// swaps to the matching screen.
import React, { useEffect } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/bricolage-grotesque'
import { useAuth } from '../popup/hooks/useAuth'
import { ToastProvider } from '../popup/components/ui/Toast'
import { LibraryApp } from '../popup/LibraryApp'
import { useSyncAccess } from './syncAccess'
import { ProOnlyScreen, SyncAccessError, SyncConsentScreen } from './SyncGate'

const Spinner = () => (
  <div className="flex items-center justify-center h-screen w-full bg-bg" aria-busy="true">
    <div className="w-6 h-6 rounded-full border-2 border-line-strong border-t-accent animate-spin" />
  </div>
)

export default function LibraryRoot() {
  const { session, loading } = useAuth()
  const access = useSyncAccess(session?.user.id ?? null)

  useEffect(() => {
    if (!loading && !session) window.location.assign('/linkverse/login')
  }, [loading, session])

  return (
    <ToastProvider>
      {loading || !session || access.status === 'loading' ? (
        <Spinner />
      ) : access.status === 'error' ? (
        <SyncAccessError onRetry={access.retry} />
      ) : !access.access.entitled ? (
        <ProOnlyScreen />
      ) : !access.access.consented ? (
        <SyncConsentScreen />
      ) : (
        // Keyed by user so switching accounts resets all per-user state.
        <LibraryApp key={session.user.id} session={session} authLoading={loading} />
      )}
    </ToastProvider>
  )
}
