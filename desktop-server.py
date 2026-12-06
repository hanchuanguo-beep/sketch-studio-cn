from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess


class CatalystHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        super().end_headers()


def main():
    dist = Path(__file__).resolve().parent / "dist"
    if not (dist / "index.html").is_file():
        raise SystemExit("缺少 dist/index.html，请先运行 npm install 和 npm run build。")

    handler = partial(CatalystHandler, directory=str(dist))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"p5Catalyst 已启动：{url}\n关闭这个终端窗口即可停止。", flush=True)
        subprocess.Popen(["/usr/bin/open", url])
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
