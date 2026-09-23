// Web-owned. The extension's db.ts is the Yjs-backed store; on the website the
// equivalent logic lives in web/mutations.ts. Re-exported so shared/messages.ts
// resolves unchanged.
export type { LinkPatch } from '../web/mutations'
