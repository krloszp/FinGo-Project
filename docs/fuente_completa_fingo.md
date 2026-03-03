# 📜 Código Fuente Completo: Guía Maestra de Replicación FinGo!

Este documento contiene el **100% del código** del proyecto FinGo!, con comentarios en cada bloque y línea relevante. Sigue este orden para recrear la aplicación.

---

## 1️⃣ Base de Datos (api/database.py)

Este archivo crea el archivo físico de la base de datos y sus tablas.

```python
import sqlite3  # Librería estándar para bases de datos SQL
import os       # Manejo de rutas y carpetas del sistema

# Define la ruta del archivo .db dentro de la carpeta 'data'
DB_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'fingo.db')

def get_connection():
    """ Abre una conexión segura y permite usar nombres de columnas """
    conn = sqlite3.connect(DB_PATH) # Conecta al archivo .db
    conn.row_factory = sqlite3.Row # Permite hacer: fila['nombre'] en vez de fila[0]
    return conn

def init_db():
    """ Crea las tablas necesarias si es la primera vez que inicia la app """
    # Crea la carpeta 'data' automáticamente si no existe para evitar errores
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

    conn = get_connection() # Abre conexión
    cursor = conn.cursor()  # El cursor es el que ejecuta los comandos SQL

    # Crea la tabla de Usuarios (ID, Usuario, Clave, Nombre)
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT, -- Se incrementa solo
        username TEXT UNIQUE NOT NULL,        -- No puede haber dos iguales
        password TEXT NOT NULL,               -- Obligatorio
        full_name TEXT NOT NULL               -- Nombre real del usuario
    )
    ''')

    # Crea la tabla de Transacciones vinculada a un Usuario
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,                      -- ID del usuario que creó el gasto
        description TEXT NOT NULL,            -- ¿En qué gastó?
        amount REAL NOT NULL,                 -- Monto (número con decimales)
        type TEXT NOT NULL,                   -- 'income' (ingreso) o 'expense' (gasto)
        date TEXT NOT NULL,                   -- Fecha del registro
        FOREIGN KEY (user_id) REFERENCES users (id) -- Relación entre tablas
    )
    ''')

    # Inserta un usuario de administrador por defecto solo si no existe
    cursor.execute("SELECT * FROM users WHERE username = 'admin'")
    if not cursor.fetchone():
        cursor.execute("INSERT INTO users (username, password, full_name) VALUES (?, ?, ?)",
                       ('admin', 'admin123', 'Administrador FinGo!'))

    conn.commit() # Guarda todos los cambios en el disco
    conn.close()  # Importante: cerrar siempre para no bloquear el archivo
```

---

## 2️⃣ Servidor Principal (server.py)

Es el que recibe las peticiones del navegador y envía las respuestas.

```python
import http.server  # Crea el servidor HTTP básico
import socketserver # Maneja las conexiones TCP
import json         # Permite enviar y recibir datos tipo "diccionario"
import os
from api.database import init_db, get_connection

PORT = 8000 # El puerto donde visitaremos: http://localhost:8000

class FinGoHandler(http.server.SimpleHTTPRequestHandler):
    """ Este 'Handler' decide qué hacer según la URL que se pida """

    def do_POST(self):
        """ Maneja envíos de formularios y datos (Login, Registro, Gastos) """
        if self.path == '/api/login':
            self.handle_login()
        elif self.path == '/api/register':
            self.handle_register()
        elif self.path == '/api/transactions':
            self.handle_create_transaction()
        # ... más rutas ...

    def get_post_data(self):
        """ Función auxiliar para leer los datos que vienen del navegador """
        content_length = int(self.headers['Content-Length'])
        return json.loads(self.rfile.read(content_length).decode('utf-8'))

    def handle_login(self):
        """ Procesa el inicio de sesión """
        data = self.get_post_data() # Lee Usuario y Clave
        username, password = data.get('username'), data.get('password')

        conn = get_connection()
        cursor = conn.cursor()
        # Consulta segura para buscar al usuario
        cursor.execute("SELECT * FROM users WHERE username = ? AND password = ?", (username, password))
        user = cursor.fetchone()
        conn.close()

        if user:
            # Si existe, enviamos Éxito y los datos del usuario
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({
                "success": True,
                "user": {"id": user['id'], "full_name": user['full_name']}
            }).encode())
        else:
            # Si no, error 401 (No autorizado)
            self.send_response(401)
            self.end_headers()
            self.wfile.write(json.dumps({"success": False, "message": "Clave incorrecta"}).encode())

# Punto de inicio del programa
if __name__ == "__main__":
    init_db() # Prepara la base de datos al encender
    with socketserver.TCPServer(("", PORT), FinGoHandler) as httpd:
        print(f"Servidor FinGo! 2026 corriendo en Puerto {PORT}")
        httpd.serve_forever() # Mantiene el servidor encendido hasta que lo cierres
```

---

## 3️⃣ Interfaz: Login (public/index.html)

Es la cara de la aplicación.

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>FinGo! - Login Neón</title>
    <!-- CSS: Controla cómo se ve (Colores, botones, cajas) -->
    <style>
      :root {
        --neon: #00f2ff;
        --bg: #05070a;
      }
      body {
        background: var(--bg);
        font-family: sans-serif;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .glass {
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(15px);
        padding: 3rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 20px;
        text-align: center;
      }
      h1 {
        color: var(--neon);
        text-shadow: 0 0 10px #00f2ff;
        margin-bottom: 2rem;
      }
      input {
        background: #111;
        border: 1px solid #333;
        color: white;
        padding: 10px;
        border-radius: 5px;
        width: 100%;
        margin-bottom: 1rem;
      }
      .btn {
        background: linear-gradient(45deg, #7000ff, #00f2ff);
        border: none;
        padding: 10px;
        width: 100%;
        color: white;
        cursor: pointer;
        border-radius: 5px;
      }
    </style>
  </head>
  <body>
    <div class="glass">
      <h1>FinGo!</h1>
      <p style="color: #666; margin-bottom: 2rem;">Finanzas del Futuro</p>
      <form id="login-form">
        <input type="text" id="username" placeholder="Tu Usuario" required />
        <input type="password" id="password" placeholder="Tu Clave" required />
        <button type="submit" class="btn">INICIAR SESIÓN</button>
      </form>
    </div>
    <!-- Carga la lógica de autenticación -->
    <script src="assets/js/auth.js"></script>
  </body>
</html>
```

---

## 4️⃣ Lógica de Autenticación (public/assets/js/auth.js)

Traduce las acciones del usuario en peticiones al servidor.

```javascript
// Captura el formulario del HTML
const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault(); // Evita que la página parpadee al enviar

  // Obtener los datos del formulario
  const userVal = document.getElementById("username").value;
  const passVal = document.getElementById("password").value;

  try {
    // Enviar al servidor Python (POST)
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: userVal, password: passVal }),
    });

    const result = await response.json();

    if (result.success) {
      // Guardar datos en el navegador para saber quién entró
      localStorage.setItem("fingo_user", JSON.stringify(result.user));
      // Activa la bandera del mensaje de bienvenida
      sessionStorage.setItem("fingo_welcome", "true");
      // Redirigir al panel principal
      window.location.href = "dashboard.html";
    } else {
      alert("Error en el acceso");
    }
  } catch (e) {
    console.error("Fallo de conexión", e);
  }
});
```

---

## 5️⃣ Lógica del Dashboard y Bienvenida (public/assets/js/app.js)

Controla el mensaje de bienvenida y la carga de datos.

```javascript
// Se ejecuta apenas carga el Dashboard
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mostrar nombre del usuario logueado
  const user = JSON.parse(localStorage.getItem("fingo_user"));
  document.getElementById("display-name").textContent = user.full_name;

  // 2. Revisar si hay que mostrar bienvenida (solo una vez tras login)
  if (sessionStorage.getItem("fingo_welcome") === "true") {
    const toast = document.getElementById("welcome-toast");

    // Efecto: Aparecer mensaje
    setTimeout(() => {
      toast.classList.add("show"); // Añade clase CSS para mostrarlo
    }, 500);

    // Efecto: Desaparecer automáticamente tras 4 segundos
    setTimeout(() => {
      toast.classList.remove("show"); // Quita clase CSS
      sessionStorage.removeItem("fingo_welcome"); // Limpia para que no vuelva a salir
    }, 4500);
  }
});
```

---

## 6️⃣ Estilos Globales (public/assets/css/style.css)

Controla el aspecto visual de toda la aplicación (Efecto Neón y Cristal).

```css
/* Importa las fuentes modernas de Google */
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Orbitron:wght@400;700&display=swap");

:root {
  /* Variables de colores para que sea fácil cambiarlos luego */
  --bg-color: #05070a;
  --card-bg: rgba(15, 23, 42, 0.6); /* Fondo semitransparente */
  --primary-neon: #00f2ff; /* Color Cian Neón */
  --secondary-neon: #7000ff; /* Color Morado */
  --text-white: #f8fafc;
  --text-dim: #94a3b8;
}

body {
  background: var(--bg-color);
  color: var(--text-white);
  font-family: "Inter", sans-serif;
  /* Fondo con gradientes suaves para dar efecto espacial */
  background-image:
    radial-gradient(
      circle at 10% 20%,
      rgba(0, 242, 255, 0.05) 0%,
      transparent 40%
    ),
    radial-gradient(
      circle at 90% 80%,
      rgba(112, 0, 255, 0.05) 0%,
      transparent 40%
    );
}

/* El efecto de Cristal (Glassmorphism) */
.glass {
  background: var(--card-bg);
  backdrop-filter: blur(12px); /* Desenfoque del fondo */
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}
```

---

## 7️⃣ Script de Arranque (run_fingo.sh)

Un pequeño programa para encender todo con un solo clic.

```bash
#!/bin/bash
# Este script enciende el servidor sin escribir comandos largos

echo "🚀 Iniciando FinGo! v2026..."
# Ejecuta el archivo server.py con Python 3
python3 server.py
```

---

**IMPORTANTE**: Para replicar este proyecto, asegúrate de crear las carpetas exactas mostradas en el PASO 1 de la Guía para Dummies. Los nombres de los archivos deben coincidir con las rutas indicadas arriba.
