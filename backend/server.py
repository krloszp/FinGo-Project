"""
Servidor Principal FinGo! (Python HTTP Server)

Este script levanta un servidor HTTP local que sirve los archivos estáticos
del frontend (HTML, CSS, JS) y expone una API REST para gestionar la base de datos.
No requiere dependencias externas más allá de la biblioteca estándar de Python 3.
"""
import http.server
import socketserver
import json
import os
import urllib.parse
from api.database import init_db, get_connection

# Configuración del puerto y directorio de archivos públicos
PORT = 8000
PUBLIC_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend')

class FinGoHandler(http.server.SimpleHTTPRequestHandler):
    """
    Custom HTTP Request Handler for the FinGo! Standalone application.
    
    This handler manages both static file serving from the 'public' directory
    and API REST endpoints for user authentication and transaction management.
    """
    def translate_path(self, path):
        """
        Maps the URL paths to the local filesystem.
        
        Args:
            path (str): The requested URL path.
            
        Returns:
            str: The absolute path to the file in the 'public' directory.
        """
        path = super().translate_path(path)
        relpath = os.path.relpath(path, os.getcwd())
        return os.path.join(PUBLIC_DIR, relpath)

    def end_headers(self):
        """
        Sends headers along with a 'Cache-Control: no-cache' to avoid browser caching
        during local development.
        """
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def do_POST(self):
        """
        Handles POST requests by routing them to the appropriate API handler.
        """
        if self.path == '/api/login':
            self.handle_login()
        elif self.path == '/api/register':
            self.handle_register()
        elif self.path == '/api/transactions':
            self.handle_create_transaction()
        elif self.path == '/api/transactions/delete':
            self.handle_delete_transaction()
        elif self.path == '/api/goals':
            self.handle_create_goal()
        elif self.path == '/api/goals/delete':
            self.handle_delete_goal()
        else:
            self.send_error(404, "Endpoint not found")

    def do_GET(self):
        """
        Handles GET requests, routing API calls or serving static files.
        """
        parsed_path = urllib.parse.urlparse(self.path)
        if parsed_path.path == '/api/transactions':
            self.handle_list_transactions()
        elif parsed_path.path == '/api/goals':
            self.handle_list_goals()
        elif parsed_path.path == '/api/tips':
            self.handle_list_tips()
        else:
            super().do_GET()

    def get_post_data(self):
        """
        Parses and returns the JSON payload from a POST request.
        
        Returns:
            dict: The parsed JSON data.
        """
        content_length = int(self.headers['Content-Length'])
        return json.loads(self.rfile.read(content_length).decode('utf-8'))

    def send_json(self, data, status=200):
        """
        Sends a JSON response to the client.
        
        Args:
            data (dict|list): The data to be serialized as JSON.
            status (int): The HTTP status code (default 200).
        """
        self.send_response(status)
        self.send_header('Content-type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode('utf-8'))

    def handle_login(self):
        """
        Procesa las solicitudes de inicio de sesión de usuario.
        
        Flujo:
        1. Extrae 'username' y 'password' del cuerpo de la petición (JSON).
        2. Consulta la base de datos SQLite buscando una coincidencia exacta.
        3. Si el usuario existe, devuelve sus datos básicos con éxito.
        4. Si no, devuelve un error 401 de autenticación.
        """
        data = self.get_post_data()
        username = data.get('username')
        password = data.get('password')
        
        conn = get_connection()
        cursor = conn.cursor()
        # Consulta segura parametrizada para evitar inyección SQL
        cursor.execute("SELECT * FROM users WHERE username = ? AND password = ?", (username, password))
        user = cursor.fetchone()
        conn.close()
        
        if user:
            # Respuesta exitosa: permite al frontend redirigir al dashboard
            self.send_json({
                "success": True,
                "user": {
                    "id": user['id'],
                    "username": user['username'],
                    "full_name": user['full_name']
                }
            })
        else:
            # Error de autenticación: el frontend mostrará un mensaje de error
            self.send_json({"success": False, "message": "Credenciales inválidas"}, status=401)

    def handle_register(self):
        """
        Procesa el registro de un nuevo usuario en la plataforma.
        
        Flujo:
        1. Valida que todos los campos requeridos estén presentes.
        2. Intenta insertar el nuevo registro en la tabla 'users'.
        3. Si el nombre de usuario ya existe, el UNIQUE constraint de la BD lanzará una excepción.
        4. Devuelve éxito o error según el resultado de la operación.
        """
        data = self.get_post_data()
        username = data.get('username')
        password = data.get('password')
        full_name = data.get('full_name')

        if not username or not password or not full_name:
            return self.send_json({"success": False, "message": "Todos los campos son obligatorios"}, status=400)

        conn = get_connection()
        cursor = conn.cursor()
        try:
            # Inserción de los datos del nuevo usuario
            cursor.execute("INSERT INTO users (username, password, full_name) VALUES (?, ?, ?)", 
                           (username, password, full_name))
            conn.commit()
            self.send_json({"success": True, "message": "Usuario registrado exitosamente"})
        except Exception as e:
            # Manejo de excepciones (ej. nombre de usuario duplicado)
            self.send_json({"success": False, "message": "El nombre de usuario ya existe o hubo un error"}, status=400)
        finally:
            conn.close()

    def handle_list_transactions(self):
        """
        Returns a list of all transactions stored in the database.
        Optionally filters by user_id if provided in the query string.
        """
        parsed_path = urllib.parse.urlparse(self.path)
        params = urllib.parse.parse_qs(parsed_path.query)
        user_id = params.get('user_id', [None])[0]

        conn = get_connection()
        cursor = conn.cursor()
        
        if user_id:
            cursor.execute("SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC", (user_id,))
        else:
            cursor.execute("SELECT * FROM transactions ORDER BY date DESC")
            
        rows = cursor.fetchall()
        conn.close()
        
        result = [dict(row) for row in rows]
        self.send_json(result)

    def handle_create_transaction(self):
        """
        Creates or updates a financial transaction.
        """
        data = self.get_post_data()
        conn = get_connection()
        cursor = conn.cursor()
        
        if 'id' in data and data['id']:
            # Update existing transaction
            cursor.execute('''
                UPDATE transactions SET description=?, amount=?, type=?, date=?, user_id=? WHERE id=?
            ''', (data['description'], data['amount'], data['type'], data['date'], data.get('user_id'), data['id']))
        else:
            # Create new transaction
            cursor.execute('''
                INSERT INTO transactions (description, amount, type, date, user_id) VALUES (?, ?, ?, ?, ?)
            ''', (data['description'], data['amount'], data['type'], data['date'], data.get('user_id')))
            
        conn.commit()
        conn.close()
        self.send_json({"success": True})

    def handle_delete_transaction(self):
        """
        Deletes a transaction based on the provided ID and user_id.
        """
        data = self.get_post_data()
        user_id = data.get('user_id')
        if not user_id:
             return self.send_json({"success": False, "message": "user_id is required"}, status=400)
             
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM transactions WHERE id = ? AND user_id = ?", (data['id'], user_id))
        conn.commit()
        conn.close()
        self.send_json({"success": True})

    def handle_list_goals(self):
        """
        Lists savings goals for a specific user.
        """
        parsed_path = urllib.parse.urlparse(self.path)
        params = urllib.parse.parse_qs(parsed_path.query)
        user_id = params.get('user_id', [None])[0]

        if not user_id:
            return self.send_json({"success": False, "message": "user_id is required"}, status=400)

        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM goals WHERE user_id = ?", (user_id,))
        rows = cursor.fetchall()
        conn.close()
        
        self.send_json([dict(row) for row in rows])

    def handle_create_goal(self):
        """
        Creates or updates a savings goal.
        """
        data = self.get_post_data()
        user_id = data.get('user_id')
        if not user_id:
            return self.send_json({"success": False, "message": "user_id is required"}, status=400)

        conn = get_connection()
        cursor = conn.cursor()
        
        if 'id' in data and data['id']:
            cursor.execute('''
                UPDATE goals SET name=?, target_amount=?, current_amount=?, deadline=? WHERE id=? AND user_id=?
            ''', (data['name'], data['target_amount'], data.get('current_amount', 0), data.get('deadline'), data['id'], user_id))
        else:
            cursor.execute('''
                INSERT INTO goals (user_id, name, target_amount, current_amount, deadline) VALUES (?, ?, ?, ?, ?)
            ''', (user_id, data['name'], data['target_amount'], data.get('current_amount', 0), data.get('deadline')))
            
        conn.commit()
        conn.close()
        self.send_json({"success": True})

    def handle_delete_goal(self):
        """
        Deletes a savings goal.
        """
        data = self.get_post_data()
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM goals WHERE id = ? AND user_id = ?", (data['id'], data.get('user_id')))
        conn.commit()
        conn.close()
        self.send_json({"success": True})

    def handle_list_tips(self):
        """
        Returns the list of financial tips.
        """
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM tips")
        rows = cursor.fetchall()
        conn.close()
        self.send_json([dict(row) for row in rows])

if __name__ == "__main__":
    # Initialize the database schema and default records
    init_db()
    with socketserver.TCPServer(("", PORT), FinGoHandler) as httpd:
        print(f"Server FinGo! 2026 running at http://localhost:{PORT}")
        # Start the server and listen indefinitely
        httpd.serve_forever()
