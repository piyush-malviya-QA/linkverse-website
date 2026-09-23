#!/usr/bin/env bash
# Copy the extension's full-page library UI into src/library.
#
# The website renders the same LibraryApp the extension shows on its full page.
# The UI is copied (not shared) because the two live in separate repos. Files
# listed in OWNED are web-specific rewrites and are never overwritten — when
# their upstream copy changes, the script prints the upstream diff so the change
# can be merged by hand. See src/library/VENDORED.md.
#
# Usage: scripts/vendor-library.sh [path/to/extension]   (default: ../extension)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
EXT="$(cd "${1:-$ROOT/../extension}" && pwd)"
SRC="$EXT/src"
DEST="$ROOT/src/library"

# Web-owned: rewritten for the website (Supabase direct, no chrome.* APIs).
OWNED=(
  popup/lib/api.ts
  popup/lib/prefs.ts
  popup/hooks/useAuth.ts
  popup/hooks/useSync.ts
  popup/hooks/useLinkActions.ts
  popup/state/useLibrary.ts
  popup/components/Brand.tsx
  popup/components/ProxiedImage.tsx
  popup/components/AccountMenu.tsx
  popup/components/settings/AccountSettings.tsx
  popup/components/settings/GeneralSettings.tsx
  background/analyze.ts
  background/db.ts
)

# Copied verbatim.
COPY=(
  popup/LibraryApp.tsx
  popup/state/filters.ts
  popup/state/useWorkspace.ts
  popup/hooks/useHotkeys.ts
  popup/lib/format.ts
  popup/components
  shared/theme.ts
  shared/messages.ts
  styles/tokens.ts
  types/interfaces.d.ts
  background/sync/contract.ts
)

# Extension-only components the library never renders.
SKIP=(popup/components/AuthScreen.tsx popup/components/CurrentPage.tsx)

is_owned() { local f; for f in "${OWNED[@]}"; do [[ "$1" == "$f" ]] && return 0; done; return 1; }
is_skipped() { local f; for f in "${SKIP[@]}"; do [[ "$1" == "$f" ]] && return 0; done; return 1; }

copy_file() {
  local rel="$1"
  if is_skipped "$rel"; then return; fi
  if is_owned "$rel"; then
    if [[ -f "$DEST/.upstream/$rel" ]] && ! diff -q "$DEST/.upstream/$rel" "$SRC/$rel" >/dev/null; then
      echo "⚠ upstream changed for web-owned $rel — review:"
      diff -u "$DEST/.upstream/$rel" "$SRC/$rel" || true
    fi
    mkdir -p "$(dirname "$DEST/.upstream/$rel")"
    cp "$SRC/$rel" "$DEST/.upstream/$rel"
    return
  fi
  mkdir -p "$(dirname "$DEST/$rel")"
  cp "$SRC/$rel" "$DEST/$rel"
}

for entry in "${COPY[@]}" "${OWNED[@]}"; do
  if [[ -d "$SRC/$entry" ]]; then
    while IFS= read -r f; do copy_file "${f#"$SRC/"}"; done < <(find "$SRC/$entry" -type f \( -name '*.ts' -o -name '*.tsx' \) -not -path '*/__tests__/*')
  elif [[ -f "$SRC/$entry" ]]; then
    copy_file "$entry"
  else
    echo "missing upstream file: $entry" >&2; exit 1
  fi
done

# Stylesheet: the extension's globals.css minus the Tailwind v3 directives
# (library.css supplies Tailwind v4 and the theme mapping).
mkdir -p "$DEST/styles"
grep -v '^@tailwind ' "$SRC/styles/globals.css" > "$DEST/styles/tokens.css"

# The one chrome.* call in LibraryApp: "Open all in tabs".
perl -0pi -e 's/chrome\.tabs\.create\(\{ url: l\.url, active: false \}\)/openUrl(l.url, true)/; s/(import \{ cx \} from .\.\/components\/ui\/cx.\n)/$1import { openUrl } from \x27.\/lib\/openUrl\x27\n/' "$DEST/popup/LibraryApp.tsx"
if grep -qE '^[^/]*\bchrome\.[a-z]' -r "$DEST" --include='*.ts' --include='*.tsx' --exclude-dir=.upstream; then
  echo "⚠ chrome.* references remain in vendored files:" >&2
  grep -rnE '^[^/]*\bchrome\.[a-z]' "$DEST" --include='*.ts' --include='*.tsx' --exclude-dir=.upstream >&2
  exit 1
fi

cp "$SRC/popup/assets/logo-128.png" "$ROOT/public/library-logo-128.png"
git -C "$EXT" rev-parse --short HEAD > "$DEST/.upstream/COMMIT"
echo "Vendored library from extension@$(cat "$DEST/.upstream/COMMIT")"
