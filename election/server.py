#!/usr/bin/env python3
import http.server
import socketserver
import os
import sys
import webbrowser
import socket


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


def find_free_port(start_port=8080):
    port = start_port
    while port < 8150:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                port += 1
    return 0


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def run_server(open_browser=True):
    dir_path = os.path.dirname(os.path.realpath(__file__))
    os.chdir(dir_path)
    port = find_free_port(8080)

    with ReusableTCPServer(("127.0.0.1", port), QuietHandler) as httpd:
        actual_port = httpd.server_address[1]
        url = f"http://127.0.0.1:{actual_port}"
        print(f"Serveur démarré sur : {url}", flush=True)
        print("Appuyez sur Ctrl+C pour arrêter le serveur.", flush=True)

        if open_browser:
            try:
                webbrowser.open(url)
            except Exception:
                pass

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nArrêt du serveur.")
            sys.exit(0)


if __name__ == "__main__":
    no_open = "--no-open" in sys.argv
    run_server(open_browser=not no_open)
