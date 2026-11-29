#!/usr/bin/env bash
# Copy gitignored weekend web encodes into public/ (and dist/ if present)
# before a ksm-510519 hosting deploy. Masters are not copied.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${WEEKEND_MEDIA_SRC:-/workspace/weekend-work-publish/media}"
DEST="$ROOT/public/media/weekend-2026-11-29"
mkdir -p "$DEST"
if [ ! -d "$SRC" ]; then
  echo "Missing media source: $SRC" >&2
  exit 1
fi
cp -v "$SRC"/*.mp4 "$DEST/"
if [ -d "$ROOT/dist" ]; then
  mkdir -p "$ROOT/dist/media/weekend-2026-11-29"
  cp -v "$SRC"/*.mp4 "$ROOT/dist/media/weekend-2026-11-29/"
fi
