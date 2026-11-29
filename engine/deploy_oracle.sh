#!/bin/bash
# Deployment script for Oracle Cloud 2C12G Instance (Ubuntu/Debian)

echo "=== Setting up SKP Downconvert Engine on Oracle Cloud ==="

# 1. Update and install dependencies
sudo apt-get update
sudo apt-get install -y python3 python3-pip git build-essential

# 2. Setup directory
mkdir -p ~/skp-engine
cp -r * ~/skp-engine/
cd ~/skp-engine

# 3. Create systemd service for 24/7 background operation
cat <<EOF | sudo tee /etc/systemd/system/skp-engine.service
[Unit]
Description=SKP Downconverter Daemon Service
After=network.target

[Service]
User=$USER
WorkingDirectory=$HOME/skp-engine
ExecStart=/usr/bin/python3 $HOME/skp-engine/server.py
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

# 4. Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable skp-engine
sudo systemctl restart skp-engine

echo "=== SKP Engine deployed successfully on port 8000! ==="
echo "Check status with: sudo systemctl status skp-engine"
