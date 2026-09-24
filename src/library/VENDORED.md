# Vendored library UI

`/dashboard` renders the browser extension's full-page library (`extension/src/popup/LibraryApp.tsx`). The code is copied here because the extension and the website are separate repos.

- **Refresh from the extension:** run `scripts/vendor-library.sh [path/to/extension]`. It defaults to `../extension`.
- **Source commit:** recorded in `.upstream/COMMIT`.
- **Don't edit copied files here.** Change them in the extension and re-vendor.

## Layout

The folders mirror `extension/src/`, so relative imports resolve without changes.

| Path | What |
| --- | --- |
| `popup/`, `shared/`, `types/`, `styles/tokens.ts`, `background/sync/contract.ts` | Copied from the extension |
| `styles/tokens.css` | The extension's `globals.css` without the `@tailwind` directives |
| `styles/library.css` | Tailwind v4 port of `extension/tailwind.config.js`. Loaded only by the `(library)` root layout |
| `web/` | Website-only code: `backend.ts` answers the extension's message protocol from Supabase, `mutations.ts` holds `db.ts`'s record transforms, `syncAccess.ts` and `SyncGate.tsx` gate the library on Pro plus storage consent, and `LibraryRoot`/`LibraryClient` are the entry point |
| `.upstream/` | The last-seen upstream copy of each web-owned file, used for diffing only (excluded from tsc) |

## Web-owned files (never overwritten)

When the extension changes one of these, the vendor script prints the upstream diff so you can merge it by hand.

| File | Why it differs |
| --- | --- |
| `popup/lib/api.ts` | Dispatches to `web/backend.ts` instead of `chrome.runtime.sendMessage` |
| `popup/lib/prefs.ts` | `localStorage` instead of `chrome.storage.local` |
| `popup/hooks/useAuth.ts` | Sign-out goes to `/login` |
| `popup/hooks/useSync.ts` | No `lv_active_user` handoff |
| `popup/hooks/useLinkActions.ts` | `window.open` instead of `chrome.tabs.create` |
| `popup/state/useLibrary.ts` | First-paint cache in `sessionStorage` |
| `popup/components/Brand.tsx` | Logo served from `/public/library-logo-128.png` |
| `popup/components/ProxiedImage.tsx` | No service-worker image proxy |
| `popup/components/AccountMenu.tsx` | Adds a "Billing" item |
| `popup/components/settings/AccountSettings.tsx` | Plan and sync state from `web/syncAccess.ts` (`get_sync_access`); Get Pro goes to `/linkverse/pricing`; billing links |
| `popup/components/settings/GeneralSettings.tsx` | Extension-only settings removed |
| `background/analyze.ts`, `background/db.ts` | Type-only stubs |
| `shared/supabase.ts` | The website's cookie-session browser client |

The script also patches the "Open all in tabs" button in `LibraryApp.tsx` to use `lib/openUrl.ts`. It fails if any other `chrome.*` call appears in a copied file.
