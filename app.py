"""
Biblia de Auditoría de Sistemas - ITIL 4 e ISO/IEC 20000-1
Servidor local sencillo (solo librería estándar de Python).

Ejecutar:  python app.py
"""
import os
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

CARPETA = os.path.dirname(os.path.abspath(__file__))


class Manejador(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass  # consola limpia


def main():
    servidor = None
    for puerto in range(8000, 8011):
        try:
            servidor = ThreadingHTTPServer(
                ("127.0.0.1", puerto), partial(Manejador, directory=CARPETA))
            break
        except OSError:
            continue
    if servidor is None:
        raise SystemExit("No hay puertos libres entre 8000 y 8010.")

    url = f"http://127.0.0.1:{puerto}"
    print(f"Biblia de Auditoría de Sistemas corriendo en {url}")
    print("Ctrl+C para detener.")
    webbrowser.open(url)
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
    finally:
        servidor.server_close()


if __name__ == "__main__":
    main()
