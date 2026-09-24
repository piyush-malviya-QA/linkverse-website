import React, { useCallback, useEffect, useState } from 'react'
import { Cloud, CloudOff, CreditCard, HardDrive, LogOut, MonitorSmartphone, Receipt, Sparkles, Trash2 } from 'lucide-react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../../../shared/supabase'
// Web: sync access comes from web/syncAccess.ts, not the service worker's cache.
import { CONSENT_DETAIL, SYNC_NOTICE, acceptSyncConsent, deleteMyCloudData, useSyncAccess } from '../../../web/syncAccess'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Skeleton } from '../ui/Skeleton'
import { displayName } from '../AccountMenu'
import { relativeTime } from '../../lib/format'

// One row returned by the public.get_account_sessions() RPC: an active GoTrue
// session for the signed-in user (scoped by auth.uid()).
interface SessionRow {
  id: string
  created_at: string | null
  updated_at: string | null
  not_after: string | null
  user_agent: string | null
  ip: string | null
  aal: string | null
}

// Best-effort friendly label from a session user-agent string.
function describeDevice(ua: string | null): string {
  if (!ua) return 'Unknown device'
  if (/expo|okhttp|linkverse|react-native|darwin|cfnetwork/i.test(ua)) {
    if (/android/i.test(ua)) return 'Linkverse app · Android'
    if (/iphone|ios|darwin|cfnetwork/i.test(ua)) return 'Linkverse app · iOS'
    return 'Linkverse mobile app'
  }
  const browser =
    /edg/i.test(ua) ? 'Edge'
    : /chrome|crios/i.test(ua) ? 'Chrome'
    : /firefox|fxios/i.test(ua) ? 'Firefox'
    : /safari/i.test(ua) ? 'Safari'
    : 'Browser'
  const os =
    /windows/i.test(ua) ? 'Windows'
    : /mac os|macintosh/i.test(ua) ? 'macOS'
    : /android/i.test(ua) ? 'Android'
    : /iphone|ipad|ios/i.test(ua) ? 'iOS'
    : /linux/i.test(ua) ? 'Linux'
    : ''
  return os ? `${browser} · ${os}` : browser
}

// The JWT's `session_id` claim identifies "this device", which can't be revoked here.
function currentSessionId(accessToken: string | undefined): string | null {
  if (!accessToken) return null
  try {
    const payload = accessToken.split('.')[1]
    const json = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')))
    return (json.session_id as string) ?? null
  } catch {
    return null
  }
}

export function AccountSettings({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const name = displayName(user)
  const [sessions, setSessions] = useState<SessionRow[]>([])
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading')
  const [thisSessionId, setThisSessionId] = useState<string | null>(null)
  const [revokingId, setRevokingId] = useState<string | null>(null)
  const accessState = useSyncAccess(user.id)
  const access = accessState.status === 'ready' ? accessState.access : null
  // Web: Pro is the same server answer the library gate uses (active/trialing).
  const isPro = !!access?.entitled
  const entitled = isPro
  const syncOn = entitled && !!access?.consented
  // Inline confirmations: 'checkout' before Get Pro, 'enable' before turning
  // sync on, 'delete' before deleting the server copy.
  const [confirming, setConfirming] = useState<null | 'checkout' | 'enable' | 'delete'>(null)
  const [syncBusy, setSyncBusy] = useState(false)
  const [syncMsg, setSyncMsg] = useState<{ text: string; error?: boolean } | null>(null)

  const load = useCallback(async () => {
    setPhase('loading')
    const { data: sessionData } = await supabase.auth.getSession()
    setThisSessionId(currentSessionId(sessionData.session?.access_token))
    const { data, error } = await supabase.rpc('get_account_sessions')
    if (error) { setPhase('error'); return }
    setSessions((data ?? []) as SessionRow[])
    setPhase('ready')
  }, [])

  // The device list is part of sync, so it's a Pro feature.
  useEffect(() => { if (entitled) load() }, [load, entitled])

  const revoke = useCallback(async (id: string) => {
    setRevokingId(id)
    const { error } = await supabase.rpc('revoke_account_session', { p_session_id: id })
    setRevokingId(null)
    if (!error) setSessions(prev => prev.filter(s => s.id !== id))
  }, [])

  // Web: checkout is the website's pricing page, which shows the same notice.
  const getPro = useCallback(() => {
    setConfirming(null)
    window.location.assign('/linkverse/pricing')
  }, [])

  const turnOnSync = useCallback(async () => {
    setConfirming(null)
    setSyncBusy(true)
    setSyncMsg(null)
    try {
      await acceptSyncConsent()
    } catch {
      setSyncMsg({ text: 'Couldn’t turn on sync. Check your connection and try again.', error: true })
    } finally {
      setSyncBusy(false)
    }
  }, [])

  // Withdraws consent too, so the web library closes until sync is turned on again.
  const removeCloudCopy = useCallback(async () => {
    setConfirming(null)
    setSyncBusy(true)
    setSyncMsg(null)
    try {
      await deleteMyCloudData()
      setSyncMsg({ text: 'The copy on our servers has been deleted. Links on your devices are kept.' })
    } catch {
      setSyncMsg({ text: 'Couldn’t delete the server copy. Check your connection and try again.', error: true })
    } finally {
      setSyncBusy(false)
    }
  }, [])

  const notice = (
    <>
      <p className="text-xs text-ink">{SYNC_NOTICE}</p>
      <p className="text-2xs text-ink-3 mt-1.5">{CONSENT_DETAIL}</p>
    </>
  )

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 p-3 rounded-md bg-surface border border-line">
        <Avatar name={name} size={44} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-ink truncate flex items-center gap-1.5">
            {name}
            {isPro && <span className="inline-flex items-center gap-0.5 h-[18px] px-1.5 rounded-full bg-accent-gradient text-on-accent text-[10px] font-bold">PRO</span>}
          </p>
          {user.email && <p className="text-xs text-ink-3 truncate">{user.email}</p>}
        </div>
      </div>

      <section>
        <h3 className="text-2xs font-semibold uppercase tracking-wider text-ink-3 mb-2">Plan</h3>
        {isPro ? (
          <div className="flex items-center gap-2.5 p-3 rounded-md border border-accent/30 bg-accent/10 text-sm text-ink">
            <Sparkles size={16} className="text-accent-bright" /> Linkverse Pro is active
          </div>
        ) : (
          <div className="p-3 rounded-md border border-line bg-surface">
            <p className="text-sm text-ink font-medium">Upgrade to Pro</p>
            <p className="text-2xs text-ink-3 mt-0.5 mb-3">Sync your links across your devices and the web library.</p>
            {confirming === 'checkout' ? (
              <div className="flex flex-col gap-2">
                {notice}
                <div className="flex gap-2 mt-1">
                  <Button variant="ghost" onClick={() => setConfirming(null)}>Cancel</Button>
                  <Button icon={<CreditCard size={14} />} onClick={getPro} block>Continue to checkout</Button>
                </div>
              </div>
            ) : (
              <Button icon={<CreditCard size={14} />} onClick={() => setConfirming('checkout')} block>Get Pro</Button>
            )}
          </div>
        )}
        <div className="grid grid-cols-2 gap-2 mt-2">
          <Button variant="secondary" size="sm" icon={<CreditCard size={13} />} onClick={() => window.location.assign('/linkverse/dashboard/subscriptions')}>Manage subscription</Button>
          <Button variant="secondary" size="sm" icon={<Receipt size={13} />} onClick={() => window.location.assign('/linkverse/dashboard/payments')}>Payment history</Button>
        </div>
      </section>

      <section>
        <h3 className="text-2xs font-semibold uppercase tracking-wider text-ink-3 mb-2">Sync</h3>
        <div className="flex flex-col gap-2 p-3 rounded-md border border-line bg-surface">
          {syncOn ? (
            <p className="flex items-start gap-2 text-xs text-ink"><Cloud size={14} className="text-ok shrink-0 mt-px" />
              Sync is on. Your links are stored on our servers and synced across your devices and the web library.</p>
          ) : entitled ? (
            confirming === 'enable' ? (
              <>
                {notice}
                <div className="flex gap-2 mt-1">
                  <Button variant="ghost" onClick={() => setConfirming(null)}>Not now</Button>
                  <Button loading={syncBusy} onClick={turnOnSync} block>Store on servers and sync</Button>
                </div>
              </>
            ) : (
              <>
                <p className="flex items-start gap-2 text-xs text-ink"><CloudOff size={14} className="text-ink-3 shrink-0 mt-px" />
                  Sync is off. Your links are only on your devices.</p>
                <Button size="sm" loading={syncBusy} onClick={() => setConfirming('enable')}>Turn on sync</Button>
              </>
            )
          ) : (
            <p className="flex items-start gap-2 text-xs text-ink"><HardDrive size={14} className="text-ink-3 shrink-0 mt-px" />
              On Free, your links stay on your devices and don’t sync. Sync is a Pro feature.</p>
          )}
          {access?.hasCloudData && (
            confirming === 'delete' ? (
              <div className="flex flex-col gap-2 pt-2 border-t border-line">
                <p className="text-xs text-ink">This removes your links, collections and device list from our servers. Links on your devices are kept{syncOn ? ', and sync turns off until you turn it on again. The web library closes until then' : ''}.</p>
                <div className="flex gap-2">
                  <Button variant="ghost" onClick={() => setConfirming(null)}>Cancel</Button>
                  <Button variant="danger" loading={syncBusy} onClick={removeCloudCopy} block>Delete server copy</Button>
                </div>
              </div>
            ) : (
              <Button size="sm" variant="danger-ghost" icon={<Trash2 size={13} />} disabled={syncBusy} onClick={() => setConfirming('delete')}>
                Delete server copy
              </Button>
            )
          )}
          {syncMsg && <p className={syncMsg.error ? 'text-2xs text-danger' : 'text-2xs text-ink-3'}>{syncMsg.text}</p>}
        </div>
      </section>

      {entitled && <section>
        <h3 className="text-2xs font-semibold uppercase tracking-wider text-ink-3 mb-2">Signed-in devices</h3>
        {phase === 'loading' && <div className="flex flex-col gap-2"><Skeleton className="h-12 !rounded-md" /><Skeleton className="h-12 !rounded-md" /></div>}
        {phase === 'error' && <p className="text-xs text-ink-3">Couldn’t load sessions. <button className="text-accent-bright hover:underline" onClick={load}>Retry</button></p>}
        {phase === 'ready' && sessions.length === 0 && <p className="text-xs text-ink-3">No active sessions found.</p>}
        {phase === 'ready' && sessions.length > 0 && (
          <ul className="flex flex-col rounded-md border border-line bg-surface overflow-hidden">
            {sessions.map(s => {
              const isCurrent = thisSessionId != null && s.id === thisSessionId
              return (
                <li key={s.id} className="flex items-center gap-3 px-3 py-2.5 border-b border-line last:border-0">
                  <MonitorSmartphone size={16} className="text-ink-3 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-ink truncate flex items-center gap-1.5">
                      {describeDevice(s.user_agent)}
                      {isCurrent && <span className="text-[10px] font-semibold text-accent-bright bg-accent/15 px-1.5 py-0.5 rounded-full">This device</span>}
                    </p>
                    <p className="text-2xs text-ink-3 truncate">
                      {s.ip ? `${s.ip} · ` : ''}active {relativeTime(s.updated_at) || relativeTime(s.created_at)}
                    </p>
                  </div>
                  {!isCurrent && (
                    <Button size="sm" variant="danger-ghost" loading={revokingId === s.id} onClick={() => revoke(s.id)}>Sign out</Button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>}

      <Button variant="secondary" icon={<LogOut size={14} />} onClick={onSignOut} className="!text-danger">
        Sign out of this browser
      </Button>
    </div>
  )
}
