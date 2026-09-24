'use client'

// What the web library shows instead of the library when the account may not
// sync. The web library has no local copy, so without sync there is nothing
// to show: Free gets the Pro explainer, Pro without consent gets the storage
// notice. Neither screen calls sync_pull or sync_push.
import React, { useState } from 'react'
import { AlertTriangle, Cloud, HardDrive, LogOut, Sparkles } from 'lucide-react'
import { Brand } from '../popup/components/Brand'
import { Button } from '../popup/components/ui/Button'
import { signOutThisDevice } from '../popup/hooks/useAuth'
import { CONSENT_DETAIL, SYNC_NOTICE, acceptSyncConsent } from './syncAccess'

function Screen({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-bg flex flex-col">
      <header className="flex items-center justify-between px-4 sm:px-6 h-14 border-b border-line">
        <a href="/linkverse" aria-label="Linkverse home"><Brand /></a>
        <Button variant="ghost" size="sm" icon={<LogOut size={13} />} onClick={signOutThisDevice}>Sign out</Button>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-[440px] p-6 rounded-lg bg-surface border border-line shadow-2 animate-fade-in">
          <div className="w-11 h-11 rounded-md bg-accent/15 text-accent-bright flex items-center justify-center mb-4">{icon}</div>
          <h1 className="font-display text-lg font-semibold text-ink mb-2">{title}</h1>
          {children}
        </div>
      </main>
    </div>
  )
}

/** Free account: the web library is part of Pro. */
export function ProOnlyScreen() {
  return (
    <Screen icon={<Sparkles size={20} />} title="The web library is part of Pro">
      <p className="text-sm text-ink-2">
        With Pro, your links are stored on our servers so you can open them here and keep them in sync across your devices.
      </p>
      <p className="flex items-start gap-2 text-xs text-ink-3 mt-3">
        <HardDrive size={14} className="shrink-0 mt-px" />
        On Free, your links stay on your devices only. They are never sent to our servers, so there is nothing to show here.
      </p>
      <Button size="lg" block className="mt-5" icon={<Sparkles size={15} />} onClick={() => window.location.assign('/linkverse/pricing')}>
        See Pro plans
      </Button>
    </Screen>
  )
}

/** Pro account that hasn't accepted the storage notice yet. */
export function SyncConsentScreen() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // On success the access store flips to consented and LibraryRoot loads the library.
  const accept = async () => {
    setBusy(true)
    setError(null)
    try {
      await acceptSyncConsent()
    } catch {
      setError('Couldn’t turn on sync. Check your connection and try again.')
      setBusy(false)
    }
  }

  return (
    <Screen icon={<Cloud size={20} />} title="Turn on sync?">
      <p className="text-sm text-ink">{SYNC_NOTICE}</p>
      <p className="text-xs text-ink-3 mt-2">{CONSENT_DETAIL}</p>
      <p className="text-xs text-ink-3 mt-2">The web library shows the synced copy, so it opens once sync is on.</p>
      <Button size="lg" block className="mt-5" loading={busy} onClick={accept}>Store on servers and sync</Button>
      {error && <p className="text-xs text-danger mt-2">{error}</p>}
    </Screen>
  )
}

/** get_sync_access itself failed. */
export function SyncAccessError({ onRetry }: { onRetry: () => void }) {
  return (
    <Screen icon={<AlertTriangle size={20} />} title="Couldn’t open your library">
      <p className="text-sm text-ink-2">We couldn’t check your plan. Check your connection and try again.</p>
      <Button size="lg" block className="mt-5" onClick={onRetry}>Try again</Button>
    </Screen>
  )
}
