#!/usr/bin/env bash
set -euo pipefail

# Deploy script: pulls latest changes and (re)starts services via Docker Compose.
# Usage:
#   ./deploy.sh
#   ./deploy.sh main

BRANCH="${1:-}"

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

echo "==> Project: $PROJECT_ROOT"

if ! command -v git >/dev/null 2>&1; then
  echo "ERROR: git is not installed." >&2
  exit 1
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "ERROR: docker is not installed." >&2
  exit 1
fi

if ! docker compose version >/dev/null 2>&1; then
  echo "ERROR: docker compose (v2) is not available. Install docker-compose-plugin." >&2
  exit 1
fi

if [[ ! -d .git ]]; then
  echo "ERROR: this directory is not a git repository (.git not found)." >&2
  exit 1
fi

echo "==> Fetching updates"
git fetch --prune

if [[ -n "$BRANCH" ]]; then
  echo "==> Checking out branch: $BRANCH"
  git checkout "$BRANCH"
fi

echo "==> Pulling latest changes"
git pull --ff-only

echo "==> Building and starting services"
docker compose up -d --build

echo "==> Done"
docker compose ps
