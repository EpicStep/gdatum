#!/usr/bin/env bash
#
# Builds the Next.js frontend in web/ and writes the static export to
# web/out/, which is picked up by Go via //go:embed in embed.go.
#
# Intended to run as a goreleaser before.hook (and locally before any
# release/docker build), so the binary always embeds a fresh frontend.
#
# Requires: node 20+, pnpm 10+.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
WEB_DIR="${REPO_ROOT}/web"

if [[ ! -d "${WEB_DIR}" ]]; then
  echo "build-frontend: ${WEB_DIR} not found" >&2
  exit 1
fi

cd "${WEB_DIR}"

if ! command -v pnpm >/dev/null 2>&1; then
  echo "build-frontend: pnpm not found in PATH" >&2
  exit 1
fi

echo "build-frontend: installing dependencies"
pnpm install --frozen-lockfile

# Intentionally do NOT regenerate the API schema here. The committed
# src/lib/api/schema.ts is the contract the frontend was written and
# tested against. If api/spec.yaml has drifted (new/renamed/removed
# fields), regenerating mid-release could either silently break behaviour
# (incompatible type widenings) or fail TS — both bad for a hot release.
# Devs run `pnpm gen:api` deliberately, fix the call sites, and commit.

echo "build-frontend: building static export"
pnpm build

if [[ ! -f "${WEB_DIR}/out/index.html" ]]; then
  echo "build-frontend: expected web/out/index.html after build" >&2
  exit 1
fi

echo "build-frontend: ok"
