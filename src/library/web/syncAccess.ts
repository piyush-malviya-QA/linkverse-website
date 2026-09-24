// Web-owned counterpart of the extension's background/sync/access.ts and
// popup/hooks/useSyncAccess.ts. Sync is Pro-only and needs the user's consent
// to store their links on our servers (see the app repo's
// 20260924120000_pro_gated_sync.sql). The web library has no local copy, so
// it can't show anything until both are true: backend.ts refuses to call
// sync_pull/sync_push unless canSync(), and LibraryRoot shows the Pro or
// consent screen instead of the library.
import { useCallback, useEffect, useSyncExternalStore } from 'react'
import { supabase } from '../shared/supabase'

// Same wording and version as the extension's shared/supabaseConfig.ts.
export const SYNC_NOTICE =
  'With Pro, your links are stored on our servers so they can sync across your devices. On Free they stay on this device only.'
export const SYNC_NOTICE_VERSION = 1
// Consent is per account, so accepting here turns sync on for the user's
// devices as well.
export const CONSENT_DETAIL =
  'Your devices signed in to this account will start syncing too, including links you saved before upgrading. You can delete the copy on our servers at any time in Settings → Account.'

export interface SyncAccess {
  entitled: boolean
  consented: boolean
  hasCloudData: boolean
}

export type SyncAccessState =
  | { status: 'loading' }
  | { status: 'ready'; access: SyncAccess }
  | { status: 'error'; message: string }

// The SQLSTATE sync_pull/sync_push/accept_sync_consent raise when the account
// may not sync (and what an RLS write violation reports).
export const SYNC_DENIED_CODE = '42501'

let userId: string | null = null
let state: SyncAccessState = { status: 'loading' }
let inflight: Promise<void> | null = null
const listeners = new Set<() => void>()

function set(next: SyncAccessState) {
  state = next
  listeners.forEach(l => l())
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

const getState = () => state

/** True only once the server has said this account is Pro and has consented. */
export function canSync(): boolean {
  return state.status === 'ready' && state.access.entitled && state.access.consented
}

/** Called with the new state on every change (backend.ts drops its cache). */
export function onSyncAccessChange(fn: (s: SyncAccessState) => void): () => void {
  return subscribe(() => fn(state))
}

function parse(data: unknown): SyncAccess {
  const d = (data ?? {}) as { entitled?: unknown; consented?: unknown; has_cloud_data?: unknown }
  return { entitled: d.entitled === true, consented: d.consented === true, hasCloudData: d.has_cloud_data === true }
}

/**
 * Asks the server again. A re-check keeps the last known answer on screen
 * until the new one arrives, so the library isn't unmounted while it runs.
 */
export function refreshSyncAccess(): Promise<void> {
  if (!userId) return Promise.resolve()
  if (inflight) return inflight
  const forUser = userId
  inflight = (async () => {
    try {
      const { data, error } = await supabase.rpc('get_sync_access')
      if (forUser !== userId) return
      if (error) {
        // Keep a known answer on a failed re-check; only the first check errors out.
        if (state.status !== 'ready') set({ status: 'error', message: error.message })
        return
      }
      set({ status: 'ready', access: parse(data) })
    } finally {
      inflight = null
    }
  })()
  return inflight
}

/** Points the store at a user (the hook does this; exported for scripts). */
export function activateSyncAccess(id: string | null) {
  if (id === userId) return
  userId = id
  inflight = null
  set({ status: 'loading' })
  if (id) void refreshSyncAccess()
}

/** Records consent to the storage notice. Throws if the account isn't Pro. */
export async function acceptSyncConsent(): Promise<void> {
  const { data, error } = await supabase.rpc('accept_sync_consent', { p_notice_version: SYNC_NOTICE_VERSION })
  if (error) {
    await refreshSyncAccess()
    throw new Error(error.message)
  }
  set({ status: 'ready', access: parse(data) })
}

/** Deletes the account's server copy and withdraws consent. */
export async function deleteMyCloudData(): Promise<void> {
  const { error } = await supabase.rpc('delete_my_cloud_data')
  if (error) throw new Error(error.message)
  await refreshSyncAccess()
}

/** Sync access for the signed-in user; fetched once per user, shared by every caller. */
export function useSyncAccess(id: string | null): SyncAccessState & { retry: () => void } {
  useEffect(() => { activateSyncAccess(id) }, [id])
  const current = useSyncExternalStore(subscribe, getState, getState)
  const retry = useCallback(() => {
    set({ status: 'loading' })
    void refreshSyncAccess()
  }, [])
  // Before the effect has run for a new user, don't report the previous user's answer.
  return { ...(id === userId ? current : { status: 'loading' as const }), retry }
}
