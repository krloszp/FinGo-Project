import unittest
import json
import http.client
import subprocess
import time
import os
import signal

class TestFinGoAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # Start server in a separate process
        cls.server_process = subprocess.Popen(['python3', 'server.py'], 
                                             cwd='/home/ubuntu/Documentos/Proyectos/FinGo!',
                                             stdout=subprocess.DEVNULL,
                                             stderr=subprocess.DEVNULL)
        time.sleep(2) # Give it time to start

    @classmethod
    def tearDownClass(cls):
        cls.server_process.terminate()
        cls.server_process.wait()

    def test_login_fail(self):
        conn = http.client.HTTPConnection("localhost", 8000)
        payload = json.dumps({"username": "wrong", "password": "user"})
        conn.request("POST", "/api/login", payload, {"Content-Type": "application/json"})
        response = conn.getresponse()
        self.assertEqual(response.status, 401)
        data = json.loads(response.read().decode())
        self.assertFalse(data['success'])

    def test_register_and_login(self):
        conn = http.client.HTTPConnection("localhost", 8000)
        # Register
        reg_payload = json.dumps({"username": "testuser", "password": "password123", "full_name": "Test User"})
        conn.request("POST", "/api/register", reg_payload, {"Content-Type": "application/json"})
        response = conn.getresponse()
        self.assertEqual(response.status, 200)
        
        # Login
        login_payload = json.dumps({"username": "testuser", "password": "password123"})
        conn.request("POST", "/api/login", login_payload, {"Content-Type": "application/json"})
        response = conn.getresponse()
        self.assertEqual(response.status, 200)
        data = json.loads(response.read().decode())
        self.assertTrue(data['success'])
        self.assertEqual(data['user']['username'], 'testuser')

    def test_transaction_crud(self):
        conn = http.client.HTTPConnection("localhost", 8000)
        # Assuming admin user exists (it does by default)
        user_id = 1 
        
        # Create
        t_payload = json.dumps({
            "user_id": user_id,
            "description": "Test Transaction",
            "amount": 50.0,
            "type": "expense",
            "date": "2026-03-01"
        })
        conn.request("POST", "/api/transactions", t_payload, {"Content-Type": "application/json"})
        response = conn.getresponse()
        self.assertEqual(response.status, 200)

        # List
        conn.request("GET", f"/api/transactions?user_id={user_id}")
        response = conn.getresponse()
        self.assertEqual(response.status, 200)
        transactions = json.loads(response.read().decode())
        self.assertTrue(len(transactions) > 0)
        self.assertEqual(transactions[0]['description'], "Test Transaction")

if __name__ == '__main__':
    unittest.main()
