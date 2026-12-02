#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

echo "==> Memeriksa prasyarat di VPS..."
if ! command -v git >/dev/null 2>&1; then
  echo "ERROR: 'git' belum terpasang. Pasang dengan: sudo apt-get update && sudo apt-get install -y git"
  exit 1
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "ERROR: 'docker' belum terpasang. Pasang dengan: curl -fsSL https://get.docker.com | sh"
  exit 1
fi

if ! docker compose version >/dev/null 2>&1; then
  echo "ERROR: Plugin 'docker compose' v2 belum terpasang. Pasang paket docker-compose-plugin."
  exit 1
fi

chmod +x "$REPO_DIR/scripts/deploy.sh" "$REPO_DIR/scripts/setup-vps.sh"

# Siapkan berkas .env jika belum ada
if [[ ! -f "$REPO_DIR/.env" ]]; then
  cp "$REPO_DIR/.env.example" "$REPO_DIR/.env"
  CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo master)"
  sed -i "s/^DEPLOY_BRANCH=.*/DEPLOY_BRANCH=${CURRENT_BRANCH}/" "$REPO_DIR/.env"
  echo "==> Berkas .env dibuat dari .env.example (DEPLOY_BRANCH=${CURRENT_BRANCH})."
fi

echo "==> Membangun dan menjalankan kontainer awal..."
docker compose up -d --build --remove-orphans

# Pasang systemd timer untuk auto-pull & auto-build setiap 1 menit jika systemd tersedia
if command -v systemctl >/dev/null 2>&1; then
  SUDO=""
  if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
    SUDO="sudo"
  fi

  REPO_OWNER="$(stat -c '%U' "$REPO_DIR")"
  EXTRA_GROUP_LINE=""
  if getent group docker >/dev/null 2>&1 && [[ "$REPO_OWNER" != "root" ]]; then
    EXTRA_GROUP_LINE="SupplementaryGroups=docker"
  fi

  SERVICE_PATH="/etc/systemd/system/phiintegrasi-autodeploy.service"
  TIMER_PATH="/etc/systemd/system/phiintegrasi-autodeploy.timer"

  echo "==> Memasang systemd auto-deploy timer (user: $REPO_OWNER, cek tiap 60 detik)..."

  $SUDO tee "$SERVICE_PATH" >/dev/null <<EOF
[Unit]
Description=PHI Integrasi Web Auto-Pull & Docker Build
After=network-online.target docker.service
Wants=network-online.target
Requires=docker.service

[Service]
Type=oneshot
User=${REPO_OWNER}
${EXTRA_GROUP_LINE}
WorkingDirectory=${REPO_DIR}
ExecStart=${REPO_DIR}/scripts/deploy.sh --check
TimeoutStartSec=600
EOF

  $SUDO tee "$TIMER_PATH" >/dev/null <<EOF
[Unit]
Description=Periksa commit baru phiintegrasi-web setiap 1 menit

[Timer]
OnBootSec=45s
OnUnitActiveSec=60s
AccuracySec=10s
Persistent=true

[Install]
WantedBy=timers.target
EOF

  $SUDO systemctl daemon-reload
  $SUDO systemctl enable --now phiintegrasi-autodeploy.timer

  echo "==> Systemd timer aktif!"
  $SUDO systemctl status phiintegrasi-autodeploy.timer --no-pager || true
else
  echo "INFO: systemd tidak terdeteksi. Gunakan GitHub Actions SSH atau cron untuk memanggil ./scripts/deploy.sh --check"
fi

echo ""
echo "=================================================================="
echo " Setup VPS selesai!"
echo " - Kontainer aktif : phiintegrasi-web"
echo " - Cek status      : docker compose ps"
echo " - Cek log deploy  : sudo journalctl -u phiintegrasi-autodeploy.service -f"
echo " - Deploy manual   : ./scripts/deploy.sh"
echo "=================================================================="
