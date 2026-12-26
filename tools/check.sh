#!/bin/bash
# The checks a change has to pass.
#   bash tools/check.sh          quick: types and unit tests
#   bash tools/check.sh --full   the above, then a build
# The Stop hook runs the quick one in cloud sessions; GitHub runs the full one on every pull request.
# Stops at the first failure. Needs no secrets and sends nothing.
set -euo pipefail
cd "$(dirname "$0")/.."
export NEXT_TELEMETRY_DISABLED=1
[ -d node_modules ] || npm ci --no-audit --no-fund

step() { echo; echo "== $*"; "$@"; }

step npm run type-check
step npm test

[ "${1:-}" = "--full" ] || { echo; echo "Quick checks passed."; exit 0; }

# The build only needs these to exist. Placeholders, so it never reaches the real Momence account.
export MOMENCE_API_TOKEN=placeholder MOMENCE_HOST_ID=1
step npm run build

echo; echo "All checks passed."
