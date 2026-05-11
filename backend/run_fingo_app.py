import subprocess
import time
import webbrowser
import os
import sys

def run_app():
    print("========================================")
    print("    Iniciando FinGo! App Mode...      ")
    print("========================================")

    # Iniciar el servidor en un proceso separado (Usando FastAPI en main.py)
    log_file = open("server_startup.log", "w")
    
    # Ruta absoluta a la raíz del proyecto y main.py
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    main_py = os.path.join(root_dir, 'main.py')
    
    # Ejecutamos main.py desde la raíz para que las rutas relativas funcionen
    server_process = subprocess.Popen(
        [sys.executable, main_py], 
        stdout=log_file, 
        stderr=subprocess.STDOUT, 
        cwd=root_dir
    )

    # Esperar un momento a que el servidor levante
    time.sleep(3)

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
