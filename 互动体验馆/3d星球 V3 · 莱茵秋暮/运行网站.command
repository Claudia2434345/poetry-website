#!/bin/bash
set -eu

ROOT="$(cd "$(dirname "$0")" && pwd)"
if ! command -v python3 >/dev/null 2>&1; then
  echo "需要 Python 3 来启动本地预览。"
  exit 1
fi

exec python3 - "$ROOT" <<'PY'
import errno
import subprocess
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 64


class PreviewHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

handler = partial(PreviewHandler, directory=sys.argv[1])
for port in range(8310, 8320):
    try:
        server = PreviewServer(("127.0.0.1", port), handler)
        break
    except OSError as exc:
        if exc.errno != errno.EADDRINUSE:
            raise
else:
    server = PreviewServer(("127.0.0.1", 0), handler)

with server:
    url = f"http://127.0.0.1:{server.server_port}/"
    print(f"德语诗歌地图 · 莱茵秋暮\n{url}", flush=True)
    print("请保持此窗口开启。按 Ctrl+C 停止预览。", flush=True)
    subprocess.run(["open", url], check=False)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
PY
