#!/usr/bin/env python3
"""index.html'i yayınlar ve /v1/* isteklerini yerel modele aktarır (CORS sorununu çözer).
Kullanım: python3 serve.py [model_portu=8080] [site_portu=8765]"""
import sys, os, http.server, urllib.request, urllib.error
UP = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 8765
class H(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def _deny(self, why):
        b = why.encode(); self.send_response(403); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def _allowed(self):
        """DNS-rebinding ve başka sitelerin yerel modele istek atmasına karşı: yalnızca bu adres(ler)den gelen istekler."""
        ok_hosts = {f"localhost:{PORT}", f"127.0.0.1:{PORT}"}
        if (self.headers.get("Host") or "").lower() not in ok_hosts: return False
        o = self.headers.get("Origin")
        return o is None or o.lower() in {f"http://{h}" for h in ok_hosts}
    def do_GET(self):
        if not self._allowed(): return self._deny("izin yok")
        if self.path.startswith("/v1"): return self.proxy()
        b = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "index.html"), "rb").read()
        self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    do_POST = proxy = lambda self: self._proxy()
    def _proxy(self):
        if not self._allowed(): return self._deny("izin yok")
        if not self.path.startswith("/v1/"): return self._deny("yalnızca /v1/ yolu aktarılır")
        n = int(self.headers.get("Content-Length") or 0)
        req = urllib.request.Request(f"http://127.0.0.1:{UP}{self.path}", data=self.rfile.read(n) if n else None,
                                     method=self.command, headers={"Content-Type": "application/json"})
        try: r = urllib.request.urlopen(req, timeout=600)
        except urllib.error.HTTPError as e: r = e
        except Exception as e:
            b = str(e).encode(); self.send_response(502); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
        self.send_response(r.status); self.send_header("Content-Type", r.headers.get("Content-Type", "application/json"))
        self.send_header("Cache-Control", "no-cache"); self.send_header("Connection", "close"); self.end_headers()
        while (c := r.read(1024)):
            self.wfile.write(c); self.wfile.flush()
        self.close_connection = True
    def log_message(self, *a): pass
print(f"http://localhost:{PORT}  ->  model: 127.0.0.1:{UP}")
http.server.ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
