from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

PUBLIC = frozenset({"/", "/index.html", "/style.css", "/ui.mjs", "/logic.mjs", "/validate.mjs"})

class Handler(SimpleHTTPRequestHandler):
    def permitted(self):
        if urlsplit(self.path).path not in PUBLIC:
            self.send_error(404)
            return False
        return True

    def do_GET(self):
        if self.permitted():
            super().do_GET()

    def do_HEAD(self):
        if self.permitted():
            super().do_HEAD()

if __name__ == "__main__":
    handler = partial(Handler, directory=str(Path(__file__).resolve().parent))
    with ThreadingHTTPServer(("127.0.0.1", 5173), handler) as server:
        print("PaperDesk: http://127.0.0.1:5173/", flush=True)
        server.serve_forever()
