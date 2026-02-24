"""
Módulo de Base de Datos para FinGo!

Proporciona la inicialización de la base de datos SQLite y las funciones
de conexión para manejar la persistencia de usuarios y transacciones.
"""
import sqlite3
import os

# Ruta absoluta al archivo de la base de datos
DB_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'fingo.db')

def get_connection():
    """
    Crea y devuelve una conexión a la base de datos SQLite.
    
    Returns:
        sqlite3.Connection: Objeto de conexión con row_factory configurado
                            para devolver filas como diccionarios.
    """
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    # Ensure data directory exists
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    
    conn = get_connection()
    cursor = conn.cursor()
    
    # Create users table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        full_name TEXT NOT NULL
    )
    ''')
    
    # Create transactions table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        description TEXT NOT NULL,
        amount REAL NOT NULL,
        type TEXT NOT NULL,
        date TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users (id)
    )
    ''')
    
    # Insert default admin user if not exists
    cursor.execute("SELECT * FROM users WHERE username = 'admin'")
    if not cursor.fetchone():
        cursor.execute("INSERT INTO users (username, password, full_name) VALUES (?, ?, ?)",
                       ('admin', 'admin123', 'Administrador FinGo!'))
    
    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database initialized successfully at", DB_PATH)
