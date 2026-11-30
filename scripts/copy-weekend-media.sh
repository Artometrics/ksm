#!/usr/bin/env bash
# Weekend work web encodes used to be copied into public/ and dist/ before a
# ksm-510519 hosting deploy. They now live in the public GitHub release
# media-2026-11-30 and are linked from the journal posts, so this script no
# longer copies MP4s into the hosting tree (that was blowing the Spark
# daily bandwidth cap).
set -euo pipefail
echo "copy-weekend-media.sh: not copying MP4s."
echo "Videos are on https://github.com/Artometrics/ksm/releases/tag/media-2026-11-30"
exit 0
