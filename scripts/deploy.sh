#!/usr/bin/env bash
set -euo pipefail

# Pindah ke direktori akar repositori
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

# Muat variabel dari .env jika tersedia
if [[ -f .env ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

BRANCH="${DEPLOY_BRANCH:-master}"
MODE="${1:---manual}"
LOCK_FILE="/tmp/phiintegrasi-web-deploy.lock"

# Cegah dua proses deploy berjalan bersamaan
if command -v flock >/dev/null 2>&1; then
  exec 9>"$LOCK_FILE"
  if ! flock -n 9; then
    echo "[deploy] Proses deploy lain sedang berjalan, melewati eksekusi ini."
    exit 0
  fi
fi

log() {
  printf '[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"
}

# Mode --check: dipakai oleh systemd timer (hanya pull & build jika ada commit baru)
if [[ "$MODE" == "--check" ]]; then
  git fetch --quiet origin "$BRANCH"
  LOCAL_SHA="$(git rev-parse HEAD)"
  REMOTE_SHA="$(git rev-parse "origin/$BRANCH")"

  if [[ "$LOCAL_SHA" == "$REMOTE_SHA" ]]; then
    exit 0
  fi

  COMMIT_MSG="$(git log -1 --pretty=format:'%h - %s (%an)' "origin/$BRANCH")"
  log "Commit baru terdeteksi pada origin/$BRANCH: $COMMIT_MSG"
  git reset --hard "origin/$BRANCH"
elif [[ "$MODE" == "--auto" ]]; then
  # Mode --auto: dipicu oleh GitHub Actions via SSH
  log "Menarik perubahan terbaru dari origin/$BRANCH..."
  git fetch origin "$BRANCH"
  git reset --hard "origin/$BRANCH"
else
  # Mode manual: dijalankan langsung oleh admin di VPS
  log "Menarik commit terbaru dari origin/$BRANCH..."
  git pull --ff-only origin "$BRANCH"
fi

log "Membangun ulang image & memperbarui kontainer Docker..."
docker compose up -d --build --remove-orphans

log "Membersihkan dangling Docker image lama..."
docker image prune -f >/dev/null 2>&1 || true

ACTIVE_SHA="$(git rev-parse --short HEAD)"
log "Deploy selesai pada commit $ACTIVE_SHA."
docker compose ps
