import urllib.request
import json

BASE_URL = "http://localhost:8000"

def test_ai_advisor():
    print("--- Probando Asesor IA ---")
    
    # 1. Pregunta Financiera
    print("\n[Prueba 1] Pregunta Financiera:")
    payload = {"user_id": 1, "question": "¿Cómo van mis ahorros?"}
    try:
        req = urllib.request.Request(f"{BASE_URL}/api/advisor", 
                                   data=json.dumps(payload).encode('utf-8'),
                                   headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req) as response:
            res_data = json.loads(response.read().decode())
            print(f"Respuesta IA: {res_data.get('advice')}")
    except Exception as e:
        print(f"Error: {e}")

    # 2. Pregunta No Financiera
    print("\n[Prueba 2] Pregunta No Financiera (Restricción):")
    payload = {"user_id": 1, "question": "¿Quién ganó el mundial de fútbol?"}
    try:
        req = urllib.request.Request(f"{BASE_URL}/api/advisor", 
                                   data=json.dumps(payload).encode('utf-8'),
                                   headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req) as response:
            res_data = json.loads(response.read().decode())
            print(f"Respuesta IA: {res_data.get('advice')}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_ai_advisor()
