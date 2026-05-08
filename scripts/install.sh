#!/usr/bin/env bash
set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

# ── Detect Node version manager ───────────────────────────────────────────────
if command -v proto &>/dev/null; then
  VERSION_MANAGER="proto"
elif [ -s "$HOME/.nvm/nvm.sh" ]; then
  VERSION_MANAGER="nvm"
  # shellcheck source=/dev/null
  source "$HOME/.nvm/nvm.sh"
elif command -v fnm &>/dev/null; then
  VERSION_MANAGER="fnm"
  eval "$(fnm env)"
else
  echo "Error: no Node version manager found (proto, nvm, or fnm required)." >&2
  exit 1
fi

echo "Using version manager: $VERSION_MANAGER"
echo ""

# ── Step 1: root install first (creates/updates the shared lockfile) ──────────
echo "── root (lockfile)"
pnpm install
echo ""

# ── Step 2: reinstall per workspace with its own Node version ────────────────
# Each directory has a .nvmrc (nvm/fnm) or .prototools (proto) that declares
# its required Node version. We run `pnpm install` from within the directory
# so the version manager activates the correct Node first.

WORKSPACES=(
  "packages/ui"   # .nvmrc → 22  (root default)
  "apps/web"      # .nvmrc → 24
  "apps/api"      # .nvmrc → 20
)

for workspace in "${WORKSPACES[@]}"; do
  echo "── $workspace"

  # All commands run in one subshell so the version switch persists for the
  # pnpm install call below it.
  (
    cd "$workspace"

    case "$VERSION_MANAGER" in
      proto) proto use ;;
      nvm)   nvm use --silent ;;
      fnm)   fnm use --silent ;;
    esac

    echo "   node $(node --version) | pnpm $(pnpm --version)"
    pnpm install
    echo ""
  )
done

echo "All workspaces installed."
