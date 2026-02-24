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
PUBLIC_DIR = os.path.join(os.path.dirname(__file__), 'public')

class FinGoHandler(http.server.SimpleHTTPRequestHandler):
    """
    Manejador personalizado HTTP para servir rutas de API y archivos estáticos.
    """
    def translate_path(self, path):
        """
        Sobrescribe la ruta por defecto para servir la carpeta 'public' como la raíz '/' del servidor.
        """
        path = super().translate_path(path)
        relpath = os.path.relpath(path, os.getcwd())
        return os.path.join(PUBLIC_DIR, relpath)

    def do_POST(self):
        if self.path == '/api/login':
            self.handle_login()
        elif self.path == '/api/transactions':
            self.handle_create_transaction()
        elif self.path == '/api/transactions/delete':
            self.handle_delete_transaction()
        else:
            self.send_error(404, "Endpoint not found")

    def do_GET(self):
        if self.path == '/api/transactions':
            self.handle_list_transactions()
        else:
            super().do_GET()

    def get_post_data(self):
        content_length = int(self.headers['Content-Length'])
        return json.loads(self.rfile.read(content_length).decode('utf-8'))

    def send_json(self, data, status=200):
        self.send_response(status)
        self.send_header('Content-type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode('utf-8'))

    def handle_login(self):
        data = self.get_post_data()
        username = data.get('username')
        password = data.get('password')
        
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM users WHERE username = ? AND password = ?", (username, password))
        user = cursor.fetchone()
        conn.close()
        
        if user:
            self.send_json({
                "success": True,
                "user": {
                    "id": user['id'],
                    "username": user['username'],
                    "full_name": user['full_name']
                }
            })
        else:
            self.send_json({"success": False, "message": "Credenciales inválidas"}, status=401)

    def handle_list_transactions(self):
        # For simplicity, we get all transactions (in real app, filter by user)
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM transactions ORDER BY date DESC")
        rows = cursor.fetchall()
        conn.close()
        
        result = [dict(row) for row in rows]
        self.send_json(result)

    def handle_create_transaction(self):
        data = self.get_post_data()
        conn = get_connection()
        cursor = conn.cursor()
        
        if 'id' in data and data['id']:
            # Update
            cursor.execute('''
                UPDATE transactions SET description=?, amount=?, type=?, date=? WHERE id=?
            ''', (data['description'], data['amount'], data['type'], data['date'], data['id']))
        else:
            # Create
            cursor.execute('''
                INSERT INTO transactions (description, amount, type, date) VALUES (?, ?, ?, ?)
            ''', (data['description'], data['amount'], data['type'], data['date']))
            
        conn.commit()
        conn.close()
        self.send_json({"success": True})

    def handle_delete_transaction(self):
        data = self.get_post_data()
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM transactions WHERE id = ?", (data['id'],))
        conn.commit()
        conn.close()
        self.send_json({"success": True})

if __name__ == "__main__":
    init_db()
    with socketserver.TCPServer(("", PORT), FinGoHandler) as httpd:
        print(f"Server FinGo! 2026 running at http://localhost:{PORT}")
        httpd.serve_forever()
