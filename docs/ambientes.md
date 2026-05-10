# Documentación de Ambientes - FinGo!

## 1. Ambiente de Desarrollo

Para garantizar la portabilidad (Standalone), el ambiente de desarrollo se ha simplificado eliminando dependencias de software pesado.

- **Lenguaje:** Python 3.8+ (Biblioteca estándar).
- **Frontend:** HTML5, CSS3, JavaScript (ES6+).
- **Base de Datos:** SQLite 3 (Archivo portable `data/fingo.db`).
- **IDE Recomendado:** VS Code / Cursor con extensiones de Python y Live Server.
- **Control de Versiones:** Git.

### Configuración del Ambiente

No se requiere instalación de librerías externas vía `pip`, ya que se utiliza únicamente la biblioteca estándar de Python (`http.server`, `sqlite3`, `json`, etc.).

## 2. Ambiente de Pruebas

El ambiente de pruebas está diseñado para validar tanto la lógica del servidor (API) como la persistencia de datos y la interfaz de usuario.

- **Framework de Pruebas:** `unittest` (Cargado por defecto en Python).
- **Herramientas de API:** Postman / Insomnia (Para pruebas manuales de endpoints).
- **Navegadores:** Google Chrome, Mozilla Firefox, Microsoft Edge (Probado en motores Chromium).

### Ejecución de Pruebas

Para ejecutar la suite de pruebas automatizadas:

```bash
python3 tests/test_api.py
```

### Protocolo de Pruebas Manuales

1.  Limpiar el archivo `data/fingo.db` o verificar su inicialización.
2.  Levantar el servidor con `./run_fingo.sh`.
3.  Acceder a `http://localhost:8000`.
4.  Realizar el ciclo completo: Registro -> Login -> Crear Transacción -> Editar -> Eliminar -> Gráficos/Tips.
