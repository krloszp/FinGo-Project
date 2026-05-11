import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

api_key = os.environ.get("GEMINI_API_KEY", "")
print(f"API Key found: {api_key[:10]}...")

if not api_key:
    print("Error: No GEMINI_API_KEY found in .env")
    exit(1)

genai.configure(api_key=api_key)

try:
    print("Connecting to Gemini...")
    model = genai.GenerativeModel('gemini-3-flash-preview')
    response = model.generate_content("Hola, dime una frase motivadora corta.")
    print("Success!")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error AI: {e}")
