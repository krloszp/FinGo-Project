@echo off
cd /d "%~dp0"
title FinGo! Local Server
echo ========================================
echo     Iniciando FinGo! App Mode...      
echo ========================================
echo.

echo Verificando instalacion de Python...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [ERROR CRITICO] Python no esta instalado o no esta configurado en tu sistema.
    echo.
    echo Para que FinGo funcione, necesitas instalar Python:
    echo 1. Abre la Microsoft Store y busca "Python" para instalarlo.
    echo 2. O descargalo desde https://www.python.org/downloads/
    echo    IMPORTANTE: Al instalar desde la web, marca la casilla "Add Python to PATH".
    echo.
    echo Una vez instalado, vuelve a hacer doble clic en este archivo.
    echo.
    pause
    exit /b
)

echo Actualizando pip...
python -m pip install --upgrade pip --quiet

echo Instalando dependencias necesarias...
python -m pip install -r backend/requirements.txt --prefer-binary
if %errorlevel% neq 0 (
    echo.
    echo [ADVERTENCIA] Algunas dependencias podrian no haberse instalado correctamente.
    echo Intentando instalacion individual...
    python -m pip install fastapi uvicorn pydantic google-generativeai python-dotenv --prefer-binary
)

echo.
echo Presiona Ctrl+C en esta ventana para cerrar el servidor cuando termines.
echo.
cd backend
python run_fingo_app.py
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Hubo un problema al intentar ejecutar la aplicacion.
)
pause
