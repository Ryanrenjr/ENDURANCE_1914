"""Loopback-only preview of the static export, including its real 404 document."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import argparse
ROOT=Path(__file__).resolve().parents[1]/'out'
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
 def send_error(self,code,message=None,explain=None):
  page=ROOT/'404.html'
  if code==404 and page.exists():
   content=page.read_bytes();self.send_response(404);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(content)));self.end_headers()
   if self.command!='HEAD':self.wfile.write(content)
  else:super().send_error(code,message,explain)
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=8080);args=parser.parse_args()
 if not ROOT.is_dir():raise SystemExit('Build the static export first: npm run build')
 ThreadingHTTPServer(('127.0.0.1',args.port),Handler).serve_forever()
