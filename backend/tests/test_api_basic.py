import unittest
import urllib.request
import urllib.parse
import json

BASE_URL = "http://localhost:8000/api"

class TestFinGoAPI(unittest.TestCase):
    
    def test_list_tips(self):
        """Test para verificar que el endpoint de tips retorna una lista HTTP 200"""
        req = urllib.request.Request(f"{BASE_URL}/tips", method="GET")
        with urllib.request.urlopen(req) as response:
            self.assertEqual(response.status, 200)
            data = json.loads(response.read().decode())
            self.assertIsInstance(data, list)
            self.assertTrue(len(data) > 0, "No hay tips en la base de datos de prueba")

    def test_login_invalid_credentials(self):
        """Test para verificar el manejo de errores con credenciales inválidas"""
        payload = json.dumps({"username": "test_inválido", "password": "123"}).encode('utf-8')
        req = urllib.request.Request(f"{BASE_URL}/login", data=payload, headers={'Content-Length': str(len(payload))}, method="POST")
        try:
            urllib.request.urlopen(req)
        except urllib.error.HTTPError as e:
            self.assertEqual(e.code, 401)
            data = json.loads(e.read().decode())
            self.assertFalse(data["success"])

    def test_register_missing_fields(self):
        """Test para verificar que el registro falla si faltan campos"""
        payload = json.dumps({"username": "nuevo_usuario"}).encode('utf-8')
        req = urllib.request.Request(f"{BASE_URL}/register", data=payload, headers={'Content-Length': str(len(payload))}, method="POST")
        try:
            urllib.request.urlopen(req)
        except urllib.error.HTTPError as e:
            self.assertEqual(e.code, 400)
            data = json.loads(e.read().decode())
            self.assertFalse(data["success"])
            self.assertIn("obligatorios", data["message"])

if __name__ == "__main__":
    unittest.main()
