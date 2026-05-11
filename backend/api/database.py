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
    Creates and returns a connection to the SQLite database.
    
    The connection is configured with row_factory set to sqlite3.Row,
    allowing row access by column names like a dictionary.
    
    Returns:
        sqlite3.Connection: Database connection object.
    """
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """
    Initializes the database schema and seeds initial data.
    
    Creates the 'users' and 'transactions' tables if they don't exist.
    Also ensures a default 'admin' user is present for initial access.
    """
    # Ensure the data directory exists to avoid FileNotFoundError
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    
    conn = get_connection()
    cursor = conn.cursor()
    
    # Define the 'users' table structure
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        full_name TEXT NOT NULL
    )
    ''')
    
    # Define the 'transactions' table structure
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

    # Define the 'goals' table structure
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS goals (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        name TEXT NOT NULL,
        target_amount REAL NOT NULL,
        current_amount REAL DEFAULT 0,
        deadline TEXT,
        FOREIGN KEY (user_id) REFERENCES users (id)
    )
    ''')

    # Define the 'tips' table structure
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS tips (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        category TEXT NOT NULL
    )
    ''')

    # Seed initial tips if empty
    cursor.execute("SELECT COUNT(*) FROM tips")
    if cursor.fetchone()[0] == 0:
        tips_data = [
            ("Ahorro Inteligente", "Regla del 50/30/20: 50% necesidades, 30% deseos, 20% ahorro.", "General"),
            ("Inversión Temprana", "El interés compuesto es tu mejor amigo. Empieza hoy mismo.", "Inversión"),
            ("Fondo de Emergencia", "Mantén de 3 a 6 meses de gastos básicos protegidos.", "Seguridad")
        ]
        cursor.executemany("INSERT INTO tips (title, content, category) VALUES (?, ?, ?)", tips_data)
    
    # Seed the database with a default admin user if the table is empty
    cursor.execute("SELECT * FROM users WHERE username = 'admin'")
    if not cursor.fetchone():
        cursor.execute("INSERT INTO users (username, password, full_name) VALUES (?, ?, ?)",
                       ('admin', 'admin123', 'Administrador FinGo!'))
    
    conn.commit()
    conn.close()

if __name__ == "__main__":
    # Self-test block to initialize the database from the command line
    init_db()
    print("Database initialized successfully at", DB_PATH)
