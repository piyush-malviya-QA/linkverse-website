import { useCallback, useEffect, useState } from 'react'

// Web-owned. The extension keeps prefs in chrome.storage.local for its service
// worker; the website has none, so localStorage (+ the cross-tab `storage`
// event) is enough.
export interface Prefs {
  defaultCollectionId: string | null
  openInBackground: boolean
  showShortcutBar: boolean
  markSavedPages: boolean
  density: 'comfortable' | 'compact'
  libraryLayout: 'grid' | 'list'
}

export const DEFAULT_PREFS: Prefs = {
  defaultCollectionId: null,
  openInBackground: true,
  showShortcutBar: true,
  markSavedPages: false,
  density: 'comfortable',
  libraryLayout: 'grid',
}

const KEY = 'lv_prefs'

function read(raw: string | null): Prefs {
  try {
    return { ...DEFAULT_PREFS, ...(raw ? (JSON.parse(raw) as Partial<Prefs>) : {}) }
  } catch {
    return DEFAULT_PREFS
  }
}

export async function loadPrefs(): Promise<Prefs> {
  try { return read(localStorage.getItem(KEY)) } catch { return DEFAULT_PREFS }
}

export function usePrefs(): [Prefs, (patch: Partial<Prefs>) => void] {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS)

  useEffect(() => {
    loadPrefs().then(setPrefs)
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) setPrefs(read(e.newValue)) }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs(prev => {
      const next = { ...prev, ...patch }
      try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* storage blocked */ }
      return next
    })
  }, [])

  return [prefs, update]
}
