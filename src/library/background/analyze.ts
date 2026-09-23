// Web-owned. The extension's analyze.ts fetches and parses pages from the
// service worker; the website never saves links, so only the type the shared
// message definitions reference is kept.

export interface AnalysisResult {
  cleanedUrl: string
  resolvedUrl: string
  originalUrl: string
  isShortened: boolean
  status: 'ok' | 'dead' | 'unknown'
  isAuthGated: boolean
  errorDetail?: 'auth_gated' | 'bot_blocked' | 'rate_limited' | 'bad_request' | 'connection_failed'
  title: string
  description: string
  author?: string
  image?: string
  favicon: string
  domain: string
  platform?: string
}
