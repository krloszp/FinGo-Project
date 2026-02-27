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

    def do_POST(self):
        """
        Handles POST requests by routing them to the appropriate API handler.
        """
        if self.path == '/api/login':
            self.handle_login()
        elif self.path == '/api/transactions':
            self.handle_create_transaction()
        elif self.path == '/api/transactions/delete':
            self.handle_delete_transaction()
        else:
            self.send_error(404, "Endpoint not found")

    def do_GET(self):
        """
        Handles GET requests, routing API calls or serving static files.
        """
        if self.path == '/api/transactions':
            self.handle_list_transactions()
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
        Processes user login requests.
        
        Fetches user credentials from the JSON payload and validates them
        against the SQLite database.
        """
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
        """
        Returns a list of all transactions stored in the database.
        """
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM transactions ORDER BY date DESC")
        rows = cursor.fetchall()
        conn.close()
        
        result = [dict(row) for row in rows]
        self.send_json(result)

    def handle_create_transaction(self):
        """
        Creates or updates a financial transaction.
        
        If an 'id' is provided in the payload, the transaction is updated.
        Otherwise, a new record is inserted.
        """
        data = self.get_post_data()
        conn = get_connection()
        cursor = conn.cursor()
        
        if 'id' in data and data['id']:
            # Update existing transaction
            cursor.execute('''
                UPDATE transactions SET description=?, amount=?, type=?, date=? WHERE id=?
            ''', (data['description'], data['amount'], data['type'], data['date'], data['id']))
        else:
            # Create new transaction
            cursor.execute('''
                INSERT INTO transactions (description, amount, type, date) VALUES (?, ?, ?, ?)
            ''', (data['description'], data['amount'], data['type'], data['date']))
            
        conn.commit()
        conn.close()
        self.send_json({"success": True})

    def handle_delete_transaction(self):
        """
        Deletes a transaction based on the provided ID.
        """
        data = self.get_post_data()
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM transactions WHERE id = ?", (data['id'],))
        conn.commit()
        conn.close()
        self.send_json({"success": True})

if __name__ == "__main__":
    # Initialize the database schema and default records
    init_db()
    with socketserver.TCPServer(("", PORT), FinGoHandler) as httpd:
        print(f"Server FinGo! 2026 running at http://localhost:{PORT}")
        # Start the server and listen indefinitely
        httpd.serve_forever()
