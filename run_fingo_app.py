import subprocess
import time
import webbrowser
import os
import sys

def run_app():
    print("========================================")
    print("    Iniciando FinGo! App Mode...      ")
    print("========================================")

    # Iniciar el servidor en un proceso separado
    server_process = subprocess.Popen([sys.executable, "server.py"])

    # Esperar un momento a que el servidor levante
    time.sleep(2)

    # Abrir el navegador en la dirección local
    url = "http://localhost:8000"
    print(f"Abriendo FinGo! en {url}")
    webbrowser.open(url)

    try:
        # Mantener el proceso vivo para que el servidor no se cierre
        server_process.wait()
    except KeyboardInterrupt:
        print("\nCerrando FinGo!...")
        server_process.terminate()

if __name__ == "__main__":
    run_app()
