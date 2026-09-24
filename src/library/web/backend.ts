// The website's stand-in for the extension's service worker. It answers the
// same SWMessage protocol (shared/messages.ts) so the vendored UI runs
// unchanged, but talks to Supabase directly instead of a local Yjs store:
//
//   reads   sync_pull (keyset-paged, tombstones included) into an in-memory
//           cache, merged with the shared LWW rule (contract.remoteWins)
//   writes  records are computed with the same transforms as db.ts, pushed
//           with sync_push, and the server's returned rows become the cache —
//           so a lost LWW race adopts the winning version, like the extension
//
// Nothing is persisted locally; a page load pulls the library again.
//
// Sync is Pro-only and needs the storage consent (web/syncAccess.ts). Neither
// RPC is called unless canSync(); a 42501 from the server mid-session means
// access changed, so the cache is dropped and access re-checked, which swaps
// the library for the Pro or consent screen.
import type { Link, Collection } from '../types/interfaces'
import type { SWMessage, SWResponse } from '../shared/messages'
import {
  EPOCH, SYNC_PAGE, advanceCursor, chunk, defaultCollectionRecords, remoteWins, type PullCursor,
} from '../background/sync/contract'
import { supabase } from '../shared/supabase'
import { SYNC_DENIED_CODE, canSync, onSyncAccessChange, refreshSyncAccess } from './syncAccess'
import {
  applyPatch, deleteTagIn, prepareImport, renameTagIn, revive, tombstone, unfileLinks,
} from './mutations'

type Table = 'links' | 'collections'

interface RemoteRow {
  id: string
  data: Record<string, unknown> | null
  updated_at: string
  deleted_at: string | null
  edited_at: string | null
}

interface PullPage {
  links: RemoteRow[]
  collections: RemoteRow[]
  limit: number
  server_now: string
}

const freshCursor = (): PullCursor => ({ links: { ts: EPOCH, id: '' }, collections: { ts: EPOCH, id: '' } })

const state = {
  userId: null as string | null,
  links: new Map<string, Link>(),
  collections: new Map<string, Collection>(),
  cursor: freshCursor(),
  loaded: false,
  // Device-vs-server clock offset (see extension background/sync/clock.ts).
  skewMs: 0,
}
let pulling: Promise<void> | null = null

const now = () => new Date(Date.now() + state.skewMs).toISOString()

// Access withdrawn (plan lapsed, server copy deleted): forget what was pulled.
onSyncAccessChange(() => { if (!canSync() && state.loaded) reset(state.userId) })

const SYNC_OFF = 'Sync is off for this account.'

/** sync_pull / sync_push, only while the account may sync. */
async function syncRpc<T>(fn: 'sync_pull' | 'sync_push', args: Record<string, unknown>): Promise<T> {
  if (!canSync()) throw new Error(SYNC_OFF)
  const { data, error } = await supabase.rpc(fn, args)
  if (error) {
    if (error.code === SYNC_DENIED_CODE) {
      reset(state.userId)
      void refreshSyncAccess()
      throw new Error(SYNC_OFF)
    }
    throw new Error(error.message)
  }
  return data as T
}

function reset(userId: string | null) {
  state.userId = userId
  state.links = new Map()
  state.collections = new Map()
  state.cursor = freshCursor()
  state.loaded = false
  pulling = null
}

/** Applies server rows, LWW-guarded per row (mirrors syncEngine.applyRows). */
function applyRows(table: Table, rows: RemoteRow[]) {
  const map = (table === 'links' ? state.links : state.collections) as Map<string, Link | Collection>
  for (const row of rows) {
    const record = row.data as unknown as Link | Collection | null
    if (!record || typeof record !== 'object') continue
    record.id = record.id ?? row.id
    record.updatedAt = row.edited_at ?? row.updated_at
    record.deletedAt = row.deleted_at ?? undefined
    if (!remoteWins(record, map.get(record.id))) continue
    map.set(record.id, record)
  }
}

async function pullOnce(): Promise<void> {
  for (;;) {
    const t0 = Date.now()
    const page = await syncRpc<PullPage>('sync_pull', { p_cursor: state.cursor, p_limit: SYNC_PAGE })
    const t1 = Date.now()
    const serverMs = Date.parse(page.server_now)
    if (!isNaN(serverMs)) state.skewMs = serverMs - (t0 + t1) / 2
    applyRows('links', page.links)
    applyRows('collections', page.collections)
    state.cursor = {
      links: advanceCursor(state.cursor.links, page.links),
      collections: advanceCursor(state.cursor.collections, page.collections),
    }
    if (page.links.length < page.limit && page.collections.length < page.limit) break
  }
}

async function pull(): Promise<void> {
  if (!pulling) {
    pulling = pullOnce().finally(() => { pulling = null })
  }
  return pulling
}

async function ensureLoaded(): Promise<void> {
  if (state.loaded) return
  await pull()
  state.loaded = true
  // An account with no collections at all (tombstones included) gets the
  // shared starters, same as a fresh extension or phone install.
  if (state.collections.size === 0) {
    const seeds: Collection[] = defaultCollectionRecords().map(d => ({
      id: d.id, name: d.name, color: d.color, sortOrder: d.sortOrder, createdAt: d.createdAt, updatedAt: d.editedAt,
    }))
    await push('collections', seeds).catch(() => {})
  }
}

async function push(table: Table, records: (Link | Collection)[]): Promise<void> {
  for (const batch of chunk(records, SYNC_PAGE)) {
    const rows = batch.map(rec => ({
      id: rec.id,
      data: rec,
      deleted_at: rec.deletedAt ?? null,
      edited_at: rec.updatedAt ?? rec.createdAt,
    }))
    const data = await syncRpc<RemoteRow[] | null>('sync_push', { p_table: table, p_rows: rows })
    applyRows(table, data ?? [])
  }
}

const liveLinks = () => [...state.links.values()]
  .filter(l => !l.deletedAt)
  .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))

const liveCollections = () => [...state.collections.values()]
  .filter(c => !c.deletedAt)
  .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name))

function liveLink(id: string): Link {
  const l = state.links.get(id)
  if (!l || l.deletedAt) throw new Error(`Link not found: ${id}`)
  return l
}

function liveCollection(id: string): Collection {
  const c = state.collections.get(id)
  if (!c || c.deletedAt) throw new Error(`Collection not found: ${id}`)
  return c
}

const fresh = <T extends { id: string }>(map: Map<string, T>, records: { id: string }[]) =>
  records.map(r => map.get(r.id)!).filter(Boolean)

async function handle(msg: SWMessage): Promise<SWResponse> {
  if (msg.type === 'SET_ACTIVE_USER') {
    if (msg.userId !== state.userId) reset(msg.userId)
    return { type: 'ACTIVE_USER_SET' }
  }
  if (!state.userId) throw new Error('Not signed in')

  switch (msg.type) {
    case 'SYNC_NOW':
      try {
        if (state.loaded) await pull()
        else await ensureLoaded()
        return { type: 'SYNC_DONE', ok: true }
      } catch (err) {
        return { type: 'SYNC_DONE', ok: false, reason: err instanceof Error ? err.message : String(err) }
      }

    case 'LIST_LINKS':
      await ensureLoaded()
      return { type: 'LINKS_RESULT', links: liveLinks() }

    case 'LIST_COLLECTIONS':
      await ensureLoaded()
      return { type: 'COLLECTIONS_RESULT', collections: liveCollections() }

    case 'PATCH_LINK': {
      const updated = applyPatch(liveLink(msg.id), msg.patch, now())
      await push('links', [updated])
      return { type: 'UPDATE_RESULT', link: state.links.get(msg.id)! }
    }

    case 'BULK_PATCH_LINKS': {
      const t = now()
      const updated = msg.ids.map(id => state.links.get(id)).filter((l): l is Link => !!l && !l.deletedAt)
        .map(l => applyPatch(l, msg.patch, t))
      await push('links', updated)
      return { type: 'LINKS_UPDATED', links: fresh(state.links, updated) }
    }

    case 'BULK_DELETE_LINKS': {
      const t = now()
      const gone = msg.ids.map(id => state.links.get(id)).filter((l): l is Link => !!l && !l.deletedAt)
        .map(l => tombstone(l, t))
      await push('links', gone)
      return { type: 'COUNT', count: gone.length }
    }

    case 'RESTORE_LINKS': {
      const t = now()
      const back = msg.ids.map(id => state.links.get(id)).filter((l): l is Link => !!l && !!l.deletedAt)
        .map(l => revive(l, t))
      await push('links', back)
      return { type: 'LINKS_UPDATED', links: fresh(state.links, back) }
    }

    case 'CREATE_COLLECTION': {
      const t = now()
      const collection: Collection = {
        id: crypto.randomUUID(), name: msg.name, sortOrder: state.collections.size, createdAt: t, updatedAt: t,
      }
      await push('collections', [collection])
      return { type: 'COLLECTION_CREATED', collection: state.collections.get(collection.id)! }
    }

    case 'RENAME_COLLECTION': {
      const updated = { ...liveCollection(msg.id), name: msg.name, updatedAt: now() }
      await push('collections', [updated])
      return { type: 'COLLECTION_UPDATED', collection: state.collections.get(msg.id)! }
    }

    case 'SET_COLLECTION_COLOR': {
      const updated = { ...liveCollection(msg.id), color: msg.color, updatedAt: now() }
      await push('collections', [updated])
      return { type: 'COLLECTION_UPDATED', collection: state.collections.get(msg.id)! }
    }

    case 'REORDER_COLLECTIONS': {
      const t = now()
      const moved: Collection[] = []
      msg.ids.forEach((id, i) => {
        const c = state.collections.get(id)
        if (c && !c.deletedAt && c.sortOrder !== i) moved.push({ ...c, sortOrder: i, updatedAt: t })
      })
      await push('collections', moved)
      return { type: 'COLLECTIONS_RESULT', collections: liveCollections() }
    }

    case 'DELETE_COLLECTION': {
      const existing = state.collections.get(msg.id)
      if (!existing || existing.deletedAt) return { type: 'COLLECTION_DELETED', success: false }
      const t = now()
      await push('collections', [tombstone(existing, t)])
      await push('links', unfileLinks(state.links.values(), msg.id, t))
      return { type: 'COLLECTION_DELETED', success: true }
    }

    case 'RENAME_TAG': {
      const changed = renameTagIn(state.links.values(), msg.oldName, msg.newName, now())
      await push('links', changed)
      return { type: 'TAG_UPDATED', affected: changed.length }
    }

    case 'DELETE_TAG': {
      const changed = deleteTagIn(state.links.values(), msg.name, now())
      await push('links', changed)
      return { type: 'TAG_UPDATED', affected: changed.length }
    }

    case 'IMPORT_LINKS': {
      await ensureLoaded()
      const added = prepareImport(state.links, msg.links, now())
      await push('links', added)
      return { type: 'COUNT', count: added.length }
    }

    case 'FETCH_IMAGE':
      return { type: 'IMAGE_DATA', dataUrl: null }

    default:
      throw new Error(`${msg.type} is not available on the web`)
  }
}

export async function dispatch(msg: SWMessage): Promise<SWResponse> {
  try {
    return await handle(msg)
  } catch (err) {
    return { type: 'ERROR', message: err instanceof Error ? err.message : String(err) }
  }
}
