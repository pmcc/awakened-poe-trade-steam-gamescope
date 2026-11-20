#!/usr/bin/env bash
# Rebuild Awakened PoE Trade and install the AppImage to ~/.local/bin.
# Usage: ./rebuild-install.sh [--deps]   (--deps runs `npm ci` in both packages first)
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest="${DEST:-$HOME/.local/bin/awakened-poe-trade}"
deps=0
[[ "${1:-}" == "--deps" ]] && deps=1

cd "$root/renderer"
if (( deps )) || [[ ! -d node_modules ]]; then npm ci; fi
npm run build

cd "$root/main"
if (( deps )) || [[ ! -d node_modules ]]; then npm ci; fi
npm run build
npm run package -- --publish never

version="$(node -p 'require("./package.json").version')"
appimage="$root/main/dist/Awakened PoE Trade-$version.AppImage"
[[ -f "$appimage" ]] || { echo "AppImage not found: $appimage" >&2; exit 1; }

if pgrep -f "$dest" >/dev/null; then
  echo "warning: $dest is running; replacing it anyway" >&2
fi

mkdir -p "$(dirname "$dest")"
install -m 755 "$appimage" "$dest.tmp"
mv -f "$dest.tmp" "$dest"
echo "Installed $version -> $dest"
