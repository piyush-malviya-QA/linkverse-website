'use client'

// Web-owned counterpart of the extension's App.tsx: always the full-page
// library surface. The server page already checked the session, so there is
// no AuthScreen; losing the session mid-visit sends the user back to /login.
import React, { useEffect } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/bricolage-grotesque'
import { useAuth } from '../popup/hooks/useAuth'
import { ToastProvider } from '../popup/components/ui/Toast'
import { LibraryApp } from '../popup/LibraryApp'

export default function LibraryRoot() {
  const { session, loading } = useAuth()

  useEffect(() => {
    if (!loading && !session) window.location.assign('/login')
  }, [loading, session])

  return (
    <ToastProvider>
      {loading || !session ? (
        <div className="flex items-center justify-center h-screen w-full bg-bg" aria-busy="true">
          <div className="w-6 h-6 rounded-full border-2 border-line-strong border-t-accent animate-spin" />
        </div>
      ) : (
        // Keyed by user so switching accounts resets all per-user state.
        <LibraryApp key={session.user.id} session={session} authLoading={loading} />
      )}
    </ToastProvider>
  )
}
