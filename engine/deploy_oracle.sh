#!/bin/bash
# ==============================================================================
# SKP Downconvert Engine - Oracle Cloud Automated Deployment Script
# Target: Ubuntu 22.04 / 24.04 (ARM64 aarch64 & x86_64)
# ==============================================================================

set -e

echo ">>> [1/4] Preparing directories..."
APP_DIR="/opt/skp-engine"
sudo mkdir -p "$APP_DIR"
sudo chown -R $USER:$USER "$APP_DIR"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cp -f "$SCRIPT_DIR/server.py" "$APP_DIR/"
cp -f "$SCRIPT_DIR/skp_converter.py" "$APP_DIR/"
chmod +x "$APP_DIR/server.py"

echo ">>> [2/4] Registering systemd daemon (skp-engine.service)..."
cat <<EOF | sudo tee /etc/systemd/system/skp-engine.service
[Unit]
Description=SKP Downconverter Daemon Microservice
After=network.target

[Service]
User=$USER
WorkingDirectory=$APP_DIR
ExecStart=/usr/bin/python3 $APP_DIR/server.py
Restart=always
RestartSec=3
Environment=PORT=8000
Environment=PYTHONUNBUFFERED=1

[Install]
WantedBy=multi-user.target
EOF

echo ">>> [3/4] Enabling and starting service..."
sudo systemctl daemon-reload
sudo systemctl enable skp-engine
sudo systemctl restart skp-engine

echo ">>> [4/4] Verifying local health..."
sleep 2
curl -s http://127.0.0.1:8000/health || true
echo ""
echo "=== SKP Engine deployed successfully on port 8000! ==="
