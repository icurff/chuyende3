"""Serve the exported Stitch prototype on localhost only."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse, os, subprocess, webbrowser

parser=argparse.ArgumentParser()
parser.add_argument('--port',type=int,default=8765)
parser.add_argument('--no-browser',action='store_true')
args=parser.parse_args()
root=Path(__file__).resolve().parent
handler=partial(SimpleHTTPRequestHandler,directory=str(root))
try:
    server=ThreadingHTTPServer(('127.0.0.1',args.port),handler)
except OSError:
    server=ThreadingHTTPServer(('127.0.0.1',0),handler)
url=f'http://127.0.0.1:{server.server_port}/'
print('Healthcare Portal prototype: '+url,flush=True)
print('Press Ctrl+C to stop.',flush=True)
if not args.no_browser:
    opera=Path(os.environ.get('LOCALAPPDATA',''))/'Programs/Opera GX/opera.exe'
    if opera.is_file():subprocess.Popen([str(opera),url])
    else:webbrowser.open(url)
try:server.serve_forever()
except KeyboardInterrupt:pass
finally:server.server_close()