#!/usr/bin/env python3
"""
SKP Downconverter Server (Production Grade)
Runs on Oracle Cloud 2C/12G.
Port: 8000
Endpoints:
  GET  /health
  POST /api/inspect
  POST /api/convert?target=2020
  GET  /download/<file_id>
"""

import os
import sys
import json
import uuid
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse
from pathlib import Path

from skp_converter import inspect_skp, convert_skp

STORAGE_DIR = Path("/tmp/skp_storage")
STORAGE_DIR.mkdir(parents=True, exist_ok=True)

class ProductionSKPHandler(BaseHTTPRequestHandler):
    def _send_cors_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")

    def _send_json(self, data, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self._send_cors_headers()
        self.end_headers()
        self.wfile.write(json.dumps(data).encode("utf-8"))

    def do_OPTIONS(self):
        self.send_response(200)
        self._send_cors_headers()
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        
        # 1. Health check
        if parsed.path == "/health":
            self._send_json({
                "status": "healthy",
                "service": "SKP Downconverter Core",
                "version": "2.0.0",
                "engine": "lossless_zip_binary_dsp",
                "storage": str(STORAGE_DIR)
            })
            return

        # 2. File Download
        if parsed.path.startswith("/download/"):
            filename = parsed.path.replace("/download/", "").strip()
            target_file = STORAGE_DIR / filename
            
            if not target_file.exists():
                self._send_json({"error": "File not found or expired"}, status=404)
                return

            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
            self.send_header("Content-Length", str(target_file.stat().st_size))
            self._send_cors_headers()
            self.end_headers()

            with open(target_file, "rb") as f:
                while chunk := f.read(65536):
                    self.wfile.write(chunk)
            return

        self._send_json({"error": "Not Found"}, status=404)

    def do_POST(self):
        parsed = urlparse(self.path)

        # 1. Inspect endpoint
        if parsed.path in ["/inspect", "/api/inspect"]:
            content_length = int(self.headers.get("Content-Length", 0))
            if content_length == 0:
                self._send_json({"error": "Empty payload"}, status=400)
                return

            file_id = str(uuid.uuid4())
            temp_path = STORAGE_DIR / f"{file_id}_temp.skp"

            with open(temp_path, "wb") as f:
                remaining = content_length
                while remaining > 0:
                    chunk = self.rfile.read(min(remaining, 65536))
                    if not chunk:
                        break
                    f.write(chunk)
                    remaining -= len(chunk)

            info = inspect_skp(str(temp_path))
            if temp_path.exists():
                temp_path.unlink()

            self._send_json(info)
            return

        # 2. Convert endpoint
        if parsed.path in ["/convert", "/api/convert"]:
            query = parse_qs(parsed.query)
            target_year = query.get("target", ["2020"])[0]

            content_length = int(self.headers.get("Content-Length", 0))
            if content_length == 0:
                self._send_json({"error": "No file body provided"}, status=400)
                return

            task_id = str(uuid.uuid4())[:8]
            in_file = STORAGE_DIR / f"model_{task_id}_in.skp"
            out_filename = f"model_downconverted_v{target_year}_{task_id}.skp"
            out_file = STORAGE_DIR / out_filename

            with open(in_file, "wb") as f:
                remaining = content_length
                while remaining > 0:
                    chunk = self.rfile.read(min(remaining, 65536))
                    if not chunk:
                        break
                    f.write(chunk)
                    remaining -= len(chunk)

            res = convert_skp(str(in_file), str(out_file), target_year)

            if in_file.exists():
                in_file.unlink()

            if res.get("success"):
                self._send_json({
                    "success": True,
                    "task_id": task_id,
                    "download_url": f"/download/{out_filename}",
                    "details": res
                })
            else:
                self._send_json({"error": res.get("error", "Conversion failed")}, status=500)
            return

        self._send_json({"error": "Endpoint not found"}, status=404)

def run(port=8000):
    server_address = ("0.0.0.0", port)
    httpd = HTTPServer(server_address, ProductionSKPHandler)
    print(f"[SKP Engine] Running on http://0.0.0.0:{port}...")
    httpd.serve_forever()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    run(port)
