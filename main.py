from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional
import sys
import os
import google.generativeai as genai
from dotenv import load_dotenv

# Add backend directory to path so api.database can be found
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))

# Database initialization
from api.database import get_connection, init_db

load_dotenv()

# Initialize Database on startup
init_db()

# Configure Gemini AI
api_key = os.environ.get("GEMINI_API_KEY", "")
if api_key:
    genai.configure(api_key=api_key)

app = FastAPI(title="FinGo! 2026 API", description="API Backend Migrada a FastAPI con Asesor IA")

from fastapi.exceptions import RequestValidationError
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    print(f"DEBUG VALIDATION ERROR: {exc.errors()}")
    print(f"DEBUG BODY: {await request.body()}")
    return JSONResponse(
        status_code=422,
        content={"detail": exc.errors(), "body": str(await request.body())},
    )

# --- Pydantic Models ---

class LoginData(BaseModel):
    username: str
    password: str

class RegisterData(BaseModel):
    username: str
    password: str
    full_name: str

class TransactionData(BaseModel):
    id: Optional[int] = None
    user_id: int
    description: str
    amount: float
    type: str
    date: str

class DeleteTransactionData(BaseModel):
    id: int
    user_id: int

class GoalData(BaseModel):
    id: Optional[int] = None
    user_id: int
    name: str
    target_amount: float
    current_amount: Optional[float] = 0
    deadline: Optional[str] = None

class DeleteGoalData(BaseModel):
    id: int
    user_id: int

class AdvisorRequest(BaseModel):
    user_id: int

# --- Authentication Endpoints ---

@app.post("/api/login")
def login(data: LoginData):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE username = ? AND password = ?", (data.username, data.password))
    user = cursor.fetchone()
    conn.close()
    
    if user:
        return {"success": True, "user": {"id": user['id'], "username": user['username'], "full_name": user['full_name']}}
    else:
        return JSONResponse(status_code=401, content={"success": False, "message": "Credenciales inválidas"})

@app.post("/api/register")
def register(data: RegisterData):
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("INSERT INTO users (username, password, full_name) VALUES (?, ?, ?)", 
                       (data.username, data.password, data.full_name))
        conn.commit()
        return {"success": True, "message": "Usuario registrado exitosamente"}
    except Exception as e:
        return JSONResponse(status_code=400, content={"success": False, "message": "El nombre de usuario ya existe o hubo un error"})
    finally:
        conn.close()

# --- Transactions Endpoints ---

@app.get("/api/transactions")
def list_transactions(user_id: Optional[int] = None):
    conn = get_connection()
    cursor = conn.cursor()
    if user_id:
        cursor.execute("SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC", (user_id,))
    else:
        cursor.execute("SELECT * FROM transactions ORDER BY date DESC")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@app.post("/api/transactions")
def create_transaction(data: TransactionData):
    conn = get_connection()
    cursor = conn.cursor()
    if data.id:
        cursor.execute('''
            UPDATE transactions SET description=?, amount=?, type=?, date=? WHERE id=? AND user_id=?
        ''', (data.description, data.amount, data.type, data.date, data.id, data.user_id))
    else:
        cursor.execute('''
            INSERT INTO transactions (description, amount, type, date, user_id) VALUES (?, ?, ?, ?, ?)
        ''', (data.description, data.amount, data.type, data.date, data.user_id))
    conn.commit()
    conn.close()
    return {"success": True}

@app.post("/api/transactions/delete")
def delete_transaction(data: DeleteTransactionData):
    print(f"DEBUG: Delete transaction request received: {data}")
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM transactions WHERE id = ? AND user_id = ?", (data.id, data.user_id))
    rows_affected = cursor.rowcount
    conn.commit()
    conn.close()
    
    if rows_affected == 0:
        print(f"DEBUG: No transaction found with ID {data.id} for user {data.user_id}")
        # Retornamos éxito de todas formas o un error? 
        # Generalmente DELETE es idempotente, pero para depurar mejor retornar si algo falló.
        return {"success": False, "message": "No se encontró la transacción o no tienes permiso."}
        
    return {"success": True}

# --- Goals Endpoints ---

@app.get("/api/goals")
def list_goals(user_id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM goals WHERE user_id = ?", (user_id,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@app.post("/api/goals")
def create_goal(data: GoalData):
    conn = get_connection()
    cursor = conn.cursor()
    if data.id:
        cursor.execute('''
            UPDATE goals SET name=?, target_amount=?, current_amount=?, deadline=? WHERE id=? AND user_id=?
        ''', (data.name, data.target_amount, data.current_amount, data.deadline, data.id, data.user_id))
    else:
        cursor.execute('''
            INSERT INTO goals (user_id, name, target_amount, current_amount, deadline) VALUES (?, ?, ?, ?, ?)
        ''', (data.user_id, data.name, data.target_amount, data.current_amount, data.deadline))
    conn.commit()
    conn.close()
    return {"success": True}

@app.post("/api/goals/delete")
def delete_goal(data: DeleteGoalData):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM goals WHERE id = ? AND user_id = ?", (data.id, data.user_id))
    conn.commit()
    conn.close()
    return {"success": True}

# --- Tips & AI Advisor ---

@app.get("/api/tips")
def list_tips():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM tips")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@app.post("/api/advisor")
def ai_advisor(data: AdvisorRequest):
    # Fetch user transactions
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT description, amount, type, date FROM transactions WHERE user_id = ? ORDER BY date DESC LIMIT 30", (data.user_id,))
    rows = cursor.fetchall()
    conn.close()
    
    if not rows:
        return {"advice": "Aún no tienes transacciones. ¡Registra tus primeros ingresos y gastos para recibir consejos personalizados!"}
    
    tx_list = "\n".join([f"- {row['date']}: {row['description']} | {row['type']} | ${row['amount']}" for row in rows])
    
    prompt = f"""
    Eres un asesor financiero experto en una app moderna llamada 'FinGo!'. 
    Analiza estas transacciones recientes del usuario y dale un consejo financiero de 1 o 2 párrafos cortos. 
    Sé motivador, identifica si gasta mucho o ahorra bien, y dale una sugerencia clara. No uses markdown complejo.
    
    Transacciones:
    {tx_list}
    """
    
    if not api_key:
        return {"advice": "El Asesor IA está desactivado porque no se encontró la clave GEMINI_API_KEY en el archivo .env. Configúrala para desbloquear el poder de la IA."}
    
    try:
        # Usamos gemini-2.0-flash que es estable
        model = genai.GenerativeModel('gemini-2.0-flash')
        response = model.generate_content(prompt)
        advice = response.text
    except Exception as e:
        error_msg = str(e)
        if "429" in error_msg:
            advice = "🌟 ¡Tu Asesor IA está descansando! Has alcanzado el límite de consultas gratuitas. Para seguir recibiendo consejos financieros ilimitados y personalizados, considera actualizar a la versión Premium de FinGo! o intenta de nuevo mañana."
        else:
            print(f"CRITICAL AI ERROR: {error_msg}")
            advice = f"Sigue registrando tus transacciones para mantener tus finanzas bajo control. (El asesor volverá pronto)."
        
    return {"advice": advice.strip()}

# --- Static Files Handling ---
frontend_dir = os.path.join(os.path.dirname(__file__), 'frontend')
app.mount("/", StaticFiles(directory=frontend_dir, html=True), name="frontend")

if __name__ == "__main__":
    import uvicorn
    # Allow running the server with `python main.py`
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
