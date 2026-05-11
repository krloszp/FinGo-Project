#!/bin/bash

# FinGo! Standalone Runner
# Este script inicia el servidor de FinGo! automáticamente.

echo "========================================"
echo "    Iniciando FinGo! Standalone...    "
echo "========================================"

# Verificar si Python 3 está instalado
if ! command -v python3 &> /dev/null
then
    echo "Error: Python 3 no está instalado. Por favor instálalo para continuar."
    exit 1
fi

# Iniciar el servidor
cd backend
python3 server.py
