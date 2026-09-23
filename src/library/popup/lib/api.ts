// Web-owned. Same surface as the extension's api.ts, but messages are answered
// in-page by web/backend.ts (Supabase direct) instead of the service worker.
import type { SWMessage, SWResponse } from '../../shared/messages'
import { dispatch } from '../../web/backend'

export function sendMessage(msg: SWMessage): Promise<SWResponse> {
  return dispatch(msg)
}

/** Like sendMessage, but narrows to the expected response type and throws on
 * ERROR or a mismatched reply. */
export async function request<T extends SWResponse['type']>(
  msg: SWMessage,
  expect: T,
): Promise<Extract<SWResponse, { type: T }>> {
  const resp = await sendMessage(msg)
  if (resp.type === 'ERROR') throw new Error(resp.message)
  if (resp.type !== expect) throw new Error(`Unexpected response: ${resp.type}`)
  return resp as Extract<SWResponse, { type: T }>
}

export function toErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  if (err && typeof err === 'object' && 'message' in err) return String((err as { message: unknown }).message)
  return String(err)
}

/** The library is the page itself on the web. */
export function openLibraryPage(_hash = ''): void {}
