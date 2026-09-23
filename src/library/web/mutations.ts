// Pure record transforms, ported from extension/src/background/db.ts so the
// website edits links and collections exactly the way the extension does.
// Each function returns the records that changed; web/backend.ts pushes them.
import type { Link, Collection } from '../types/interfaces'

/** Fields the UI may edit on a link. Every change bumps updatedAt, which is the
 * LWW clock pushed as edited_at — so these sync to mobile unchanged. */
export type LinkPatch = Partial<Pick<Link,
  'title' | 'tags' | 'pinned' | 'state' | 'reminderChoice' | 'nextResurfaceAt'
  | 'resurfaceEnabled' | 'resurfaceIntervalIdx' | 'skipResurface'
>> & { collectionId?: string | null; readAt?: string | null }

export function applyPatch(existing: Link, patch: LinkPatch, now: string): Link {
  const updated: Link = { ...existing, updatedAt: now }
  for (const [key, value] of Object.entries(patch) as [keyof LinkPatch, unknown][]) {
    if (value === undefined) continue
    // null clears the field (e.g. "mark unread" drops readAt).
    if (value === null) { delete (updated as unknown as Record<string, unknown>)[key]; continue }
    if (key === 'collectionId') updated.collectionId = (value as string | null) ?? undefined
    else if (key === 'title') updated.title = String(value).trim() || existing.title
    else (updated as unknown as Record<string, unknown>)[key] = value
  }
  return updated
}

export function tombstone<T extends Link | Collection>(record: T, now: string): T {
  return { ...record, deletedAt: now, updatedAt: now }
}

/** Clears the tombstone with a fresh edit time so the revival wins LWW. */
export function revive(link: Link, now: string): Link {
  const { deletedAt: _gone, ...rest } = link
  return { ...rest, updatedAt: now }
}

export function unfileLinks(links: Iterable<Link>, collectionId: string, now: string): Link[] {
  const out: Link[] = []
  for (const link of links) {
    if (link.collectionId !== collectionId) continue
    const { collectionId: _gone, ...rest } = link
    out.push({ ...rest, updatedAt: now })
  }
  return out
}

export function renameTagIn(links: Iterable<Link>, oldName: string, newName: string, now: string): Link[] {
  const from = oldName.trim()
  const to = newName.trim()
  if (!from || !to || from === to) return []
  const out: Link[] = []
  for (const link of links) {
    if (link.deletedAt) continue
    const tags = link.tags ?? []
    if (!tags.includes(from)) continue
    out.push({ ...link, tags: [...new Set(tags.map(t => (t === from ? to : t)))], updatedAt: now })
  }
  return out
}

export function deleteTagIn(links: Iterable<Link>, name: string, now: string): Link[] {
  const target = name.trim()
  if (!target) return []
  const out: Link[] = []
  for (const link of links) {
    if (link.deletedAt) continue
    const tags = link.tags ?? []
    if (!tags.includes(target)) continue
    out.push({ ...link, tags: tags.filter(t => t !== target), updatedAt: now })
  }
  return out
}

/** Links from an export file, skipping URLs that are already saved. */
export function prepareImport(existing: Map<string, Link>, incoming: Link[], now: string): Link[] {
  const known = new Set<string>()
  for (const l of existing.values()) {
    if (l.deletedAt) continue
    known.add(l.url)
    if (l.originalUrl) known.add(l.originalUrl)
  }
  const out: Link[] = []
  const taken = new Set<string>()
  for (const raw of incoming) {
    if (!raw || typeof raw.url !== 'string' || known.has(raw.url)) continue
    const id = typeof raw.id === 'string' && !existing.has(raw.id) && !taken.has(raw.id) ? raw.id : crypto.randomUUID()
    const { deletedAt: _d, ...rest } = raw
    out.push({
      ...rest,
      id,
      title: raw.title || raw.url,
      description: raw.description ?? '',
      domain: raw.domain || safeHost(raw.url),
      status: raw.status ?? 'unknown',
      createdAt: raw.createdAt || now,
      updatedAt: now,
    })
    known.add(raw.url)
    taken.add(id)
  }
  return out
}

function safeHost(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return '' }
}
