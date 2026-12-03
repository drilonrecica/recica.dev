#!/usr/bin/env bash

set -euo pipefail

readonly REQUIRED_PNPM_VERSION="11.29.0"

if command -v pnpm >/dev/null 2>&1 && [[ "$(pnpm --version 2>/dev/null)" == "${REQUIRED_PNPM_VERSION}" ]]; then
	exec pnpm "$@"
fi

# Node 26 ships without Corepack; only use it where it actually runs.
if command -v corepack >/dev/null 2>&1 && corepack --version >/dev/null 2>&1; then
	exec corepack "pnpm@${REQUIRED_PNPM_VERSION}" "$@"
fi

exec npx --yes "pnpm@${REQUIRED_PNPM_VERSION}" "$@"
