#!/usr/bin/env python3
"""
SKP Downconverter Server (Production Grade v2.1)
Runs on Oracle Cloud 2C/12G ARM64.
Port: 8000
Features:
  - ThreadingHTTPServer for concurrent non-blocking requests
  - 60-minute automatic TTL purge daemon for ephemeral storage
  - Strict path-traversal & 210MB payload guards
  - Clean HTML status page on GET / + JSON telemetry on GET /health
"""

import os
import json
import time
import uuid
import threading
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse
from pathlib import Path

from skp_converter import inspect_skp, convert_skp

STORAGE_DIR = Path("/tmp/skp_storage")
STORAGE_DIR.mkdir(parents=True, exist_ok=True)

MAX_UPLOAD_BYTES = 210 * 1024 * 1024  # 210 MB safety ceiling
FILE_TTL_SECONDS = 3600               # 60-minute auto-purge policy
CLEANUP_INTERVAL_SECONDS = 300        # Sweep every 5 minutes
SERVER_STARTED_AT = time.time()
PUBLIC_APP_URL = os.environ.get("PUBLIC_APP_URL", "https://skp-downconvert.vercel.app")

# Per-IP concurrency guard (max 1 concurrent conversion per IP)
ACTIVE_IPS_LOCK = threading.Lock()
ACTIVE_CONVERT_IPS = set()


def cleanup_expired_files_loop():
    """Continuously purge expired .skp files older than FILE_TTL_SECONDS."""
    while True:
        try:
            now = time.time()
            removed = 0
            for item in STORAGE_DIR.iterdir():
                if not item.is_file():
                    continue
                age = now - item.stat().st_mtime
                if age > FILE_TTL_SECONDS:
                    try:
                        item.unlink()
                        removed += 1
                    except OSError:
                        pass
            if removed > 0:
                print(f"[SKP Engine] Auto-purged {removed} expired file(s) from {STORAGE_DIR}")
        except Exception as exc:
            print(f"[SKP Engine] Cleanup sweep warning: {exc}")
        time.sleep(CLEANUP_INTERVAL_SECONDS)


STATUS_HTML = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>SKP Downconvert · Cloud Engine Node</title>
  <style>
    body {{ margin:0; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; background:#080d19; color:#f1f5f9; display:flex; align-items:center; justify-content:center; min-height:100vh; padding:24px; }}
    .card {{ max-width:520px; width:100%; background:#0f172a; border:1px solid #1e2d47; border-radius:18px; padding:28px; box-shadow:0 24px 48px rgba(0,0,0,0.5); }}
    .pill {{ display:inline-flex; align-items:center; gap:8px; font-size:12px; font-weight:700; color:#34d399; background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.3); padding:5px 12px; border-radius:999px; }}
    .dot {{ width:8px; height:8px; border-radius:50%; background:#10b981; }}
    h1 {{ margin:16px 0 8px; font-size:22px; letter-spacing:-0.02em; }}
    p {{ margin:0 0 20px; color:#94a3b8; font-size:14px; line-height:1.6; }}
    .btn {{ display:inline-block; background:#ea580c; color:#fff; text-decoration:none; font-weight:700; font-size:14px; padding:11px 18px; border-radius:10px; }}
    .meta {{ margin-top:20px; padding-top:16px; border-top:1px solid #1e2d47; font-family:ui-monospace,monospace; font-size:12px; color:#64748b; }}
  </style>
</head>
<body>
  <div class="card">
    <div class="pill"><span class="dot"></span>SKP Cloud Engine Online · v2.1</div>
    <h1>SKP Downconvert Compute Node</h1>
    <p>Dedicated Oracle ARM64 conversion engine serving lossless SketchUp 2026–2021 to 2020/2017 schema downconversion with 60-minute automatic file purge.</p>
    <a class="btn" href="{PUBLIC_APP_URL}">Open Web Studio →</a>
    <div class="meta">Endpoints: GET /health · POST /api/inspect · POST /api/convert</div>
  </div>
</body>
</html>"""


class ProductionSKPHandler(BaseHTTPRequestHandler):
    def _send_cors_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")

    def _send_json(self, data, status=200):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self._send_cors_headers()
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self._send_cors_headers()
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)

        # 0. Root status card
        if parsed.path in ["/", ""]:
            body = STATUS_HTML.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self._send_cors_headers()
            self.end_headers()
            self.wfile.write(body)
            return

        # 1. Health check
        if parsed.path == "/health":
            active_files = sum(1 for p in STORAGE_DIR.iterdir() if p.is_file())
            with ACTIVE_IPS_LOCK:
                active_jobs = len(ACTIVE_CONVERT_IPS)
            self._send_json({
                "status": "healthy",
                "service": "SKP Downconverter Core",
                "version": "2.2.0",
                "mode": "threaded_concurrent",
                "engine": "lossless_zip_binary_dsp",
                "ttl_seconds": FILE_TTL_SECONDS,
                "max_concurrency_per_ip": 1,
                "active_conversions": active_jobs,
                "active_temp_files": active_files,
                "uptime_seconds": int(time.time() - SERVER_STARTED_AT),
            })
            return

        # 2. File Download (safe basename only)
        if parsed.path.startswith("/download/"):
            raw_name = parsed.path.replace("/download/", "", 1).strip()
            safe_name = Path(raw_name).name
            if not safe_name or safe_name != raw_name:
                self._send_json({"error": "Invalid filename"}, status=400)
                return

            target_file = STORAGE_DIR / safe_name
            if not target_file.exists() or not target_file.is_file():
                self._send_json({"error": "File not found or expired"}, status=404)
                return

            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Disposition", f'attachment; filename="{safe_name}"')
            self.send_header("Content-Length", str(target_file.stat().st_size))
            self._send_cors_headers()
            self.end_headers()

            with open(target_file, "rb") as f:
                while chunk := f.read(65536):
                    self.wfile.write(chunk)
            return

        self._send_json({"error": "Not Found"}, status=404)

    def _read_body_to_file(self, dest_path: Path):
        try:
            content_length = int(self.headers.get("Content-Length", 0))
        except ValueError:
            return False, ("Invalid Content-Length header", 400)

        if content_length <= 0:
            return False, ("Empty payload", 400)
        if content_length > MAX_UPLOAD_BYTES:
            return False, ("Payload exceeds 200 MB limit", 413)

        with open(dest_path, "wb") as f:
            remaining = content_length
            while remaining > 0:
                chunk = self.rfile.read(min(remaining, 65536))
                if not chunk:
                    break
                f.write(chunk)
                remaining -= len(chunk)
        return True, None

    def do_POST(self):
        parsed = urlparse(self.path)

        # 1. Inspect endpoint
        if parsed.path in ["/inspect", "/api/inspect"]:
            file_id = str(uuid.uuid4())
            temp_path = STORAGE_DIR / f"{file_id}_temp.skp"

            ok, err = self._read_body_to_file(temp_path)
            if not ok:
                if temp_path.exists():
                    temp_path.unlink()
                self._send_json({"error": err[0]}, status=err[1])
                return

            try:
                info = inspect_skp(str(temp_path))
                self._send_json(info)
            finally:
                if temp_path.exists():
                    temp_path.unlink()
            return

        # 2. Convert endpoint (enforces max 1 concurrent conversion per client IP)
        if parsed.path in ["/convert", "/api/convert"]:
            client_ip = (
                self.headers.get("CF-Connecting-IP")
                or (self.headers.get("X-Forwarded-For") or "").split(",")[0].strip()
                or self.client_address[0]
            )
            with ACTIVE_IPS_LOCK:
                if client_ip in ACTIVE_CONVERT_IPS:
                    self._send_json(
                        {
                            "error": "A conversion from your IP is already in progress. Please wait a few seconds before starting another task."
                        },
                        status=429,
                    )
                    return
                ACTIVE_CONVERT_IPS.add(client_ip)

            try:
                query = parse_qs(parsed.query)
                target_year = query.get("target", ["2020"])[0]

                task_id = str(uuid.uuid4())[:8]
                in_file = STORAGE_DIR / f"model_{task_id}_in.skp"
                out_filename = f"model_downconverted_v{target_year}_{task_id}.skp"
                out_file = STORAGE_DIR / out_filename

                ok, err = self._read_body_to_file(in_file)
                if not ok:
                    if in_file.exists():
                        in_file.unlink()
                    self._send_json({"error": err[0]}, status=err[1])
                    return

                try:
                    res = convert_skp(str(in_file), str(out_file), target_year)
                finally:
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
            finally:
                with ACTIVE_IPS_LOCK:
                    ACTIVE_CONVERT_IPS.discard(client_ip)
            return

        self._send_json({"error": "Endpoint not found"}, status=404)


def run(port=8000):
    cleaner = threading.Thread(target=cleanup_expired_files_loop, daemon=True)
    cleaner.start()
    server_address = ("0.0.0.0", port)
    httpd = ThreadingHTTPServer(server_address, ProductionSKPHandler)
    print(f"[SKP Engine v2.1] Threaded server running on http://0.0.0.0:{port} (TTL={FILE_TTL_SECONDS}s)...")
    httpd.serve_forever()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    run(port)
