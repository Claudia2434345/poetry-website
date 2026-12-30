#!/bin/zsh
cd "$(dirname "$0")"
python3 - <<'PY'
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import webbrowser
server = ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler)
url = f'http://127.0.0.1:{server.server_port}/'
print(url, flush=True)
webbrowser.open(url)
server.serve_forever()
PY
